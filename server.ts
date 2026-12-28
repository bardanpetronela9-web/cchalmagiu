import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Strict allowlisted TikTok target — never accepts URLs from client requests.
const TIKTOK_HANDLE = 'uncontsecund';
const TIKTOK_PROFILE_URL = `https://www.tiktok.com/@${TIKTOK_HANDLE}`;
const TIKTOK_LIVE_URL = `https://www.tiktok.com/@${TIKTOK_HANDLE}/live`;
const CACHE_TTL_MS = 45_000;
const FETCH_TIMEOUT_MS = 6_000;
const MAX_HTML_BYTES = 1_500_000;

interface TikTokLiveStatus {
  handle: string;
  isLive: boolean;
  roomId: string | null;
  title: string | null;
  viewerCount: number | null;
  profileUrl: string;
  liveUrl: string;
  checkedAt: string;
  statusSource: 'live_check' | 'fallback';
}

let cachedStatus: { data: TikTokLiveStatus; expiresAt: number } | null = null;
let inFlightCheck: Promise<TikTokLiveStatus> | null = null;

function safeString(val: unknown, maxLen = 140): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  return trimmed ? trimmed.slice(0, maxLen) : null;
}

function safeNumber(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
    return Math.floor(val);
  }
  return null;
}

function extractLiveInfoFromHtml(html: string): {
  isLive: boolean;
  roomId: string | null;
  title: string | null;
  viewerCount: number | null;
} {
  // 1. Check TikTok Universal Data JSON script safely
  const universalMatch = html.match(
    /<script[^>]*id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/
  );
  if (universalMatch?.[1]) {
    try {
      const parsed = JSON.parse(universalMatch[1]);
      const defaultScope = parsed?.__DEFAULT_SCOPE__;
      const liveDetail = defaultScope?.['webapp.live-detail'];
      const userDetail = defaultScope?.['webapp.user-detail'];

      const liveRoom = liveDetail?.liveRoom ?? liveDetail?.liveRoomInfo;
      if (liveRoom && typeof liveRoom === 'object') {
        const status = liveRoom.status ?? liveRoom.liveRoomInfo?.status;
        const roomId = safeString(String(liveRoom.roomId ?? ''), 40);
        const isLive = status === 2 || status === '2';
        return {
          isLive,
          roomId: isLive ? roomId : null,
          title: isLive ? safeString(liveRoom.title) : null,
          viewerCount: isLive
            ? safeNumber(liveRoom.liveRoomStats?.userCount ?? liveRoom.userCount)
            : null,
        };
      }

      const userRoomId = safeString(String(userDetail?.userInfo?.user?.roomId ?? ''), 40);
      if (userRoomId && userRoomId !== '0') {
        return {
          isLive: true,
          roomId: userRoomId,
          title: null,
          viewerCount: null,
        };
      }
    } catch {
      // Ignore malformed JSON blocks and continue to next parser
    }
  }

  // 2. Check SIGI_STATE JSON fallback
  const sigiMatch = html.match(/<script[^>]*id="SIGI_STATE"[^>]*>([\s\S]*?)<\/script>/);
  if (sigiMatch?.[1]) {
    try {
      const parsed = JSON.parse(sigiMatch[1]);
      const liveRoom = parsed?.LiveRoom?.liveRoomUserInfo;
      if (liveRoom && typeof liveRoom === 'object') {
        const status = liveRoom.liveRoom?.status ?? liveRoom.user?.status;
        const roomId = safeString(String(liveRoom.user?.roomId ?? liveRoom.liveRoom?.roomId ?? ''), 40);
        const isLive = status === 2 || (Boolean(roomId) && roomId !== '0' && status !== 4);
        return {
          isLive,
          roomId: isLive ? roomId : null,
          title: isLive ? safeString(liveRoom.liveRoom?.title) : null,
          viewerCount: isLive
            ? safeNumber(liveRoom.liveRoom?.liveRoomStats?.userCount)
            : null,
        };
      }
    } catch {
      // Ignore malformed JSON blocks
    }
  }

  // 3. Conservative fallback check for explicit TikTok live room status field
  const statusMatch = html.match(/"liveRoomInfo"\s*:\s*\{[^}]*"status"\s*:\s*(\d+)/);
  if (statusMatch) {
    const isLive = statusMatch[1] === '2';
    const roomMatch = html.match(/"roomId"\s*:\s*"(\d+)"/);
    return {
      isLive,
      roomId: isLive && roomMatch?.[1] && roomMatch[1] !== '0' ? roomMatch[1] : null,
      title: null,
      viewerCount: null,
    };
  }

  return { isLive: false, roomId: null, title: null, viewerCount: null };
}

async function fetchTikTokLiveStatus(): Promise<TikTokLiveStatus> {
  const checkedAt = new Date().toISOString();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(TIKTOK_LIVE_URL, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ro-RO,ro;q=0.9,en;q=0.8',
      },
      redirect: 'follow',
    });

    if (!response.ok) {
      return {
        handle: TIKTOK_HANDLE,
        isLive: false,
        roomId: null,
        title: null,
        viewerCount: null,
        profileUrl: TIKTOK_PROFILE_URL,
        liveUrl: TIKTOK_LIVE_URL,
        checkedAt,
        statusSource: 'fallback',
      };
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return {
        handle: TIKTOK_HANDLE,
        isLive: false,
        roomId: null,
        title: null,
        viewerCount: null,
        profileUrl: TIKTOK_PROFILE_URL,
        liveUrl: TIKTOK_LIVE_URL,
        checkedAt,
        statusSource: 'fallback',
      };
    }

    const rawText = await response.text();
    const boundedHtml =
      rawText.length > MAX_HTML_BYTES ? rawText.slice(0, MAX_HTML_BYTES) : rawText;
    const info = extractLiveInfoFromHtml(boundedHtml);

    return {
      handle: TIKTOK_HANDLE,
      isLive: info.isLive,
      roomId: info.roomId,
      title: info.title,
      viewerCount: info.viewerCount,
      profileUrl: TIKTOK_PROFILE_URL,
      liveUrl: TIKTOK_LIVE_URL,
      checkedAt,
      statusSource: 'live_check',
    };
  } catch {
    return {
      handle: TIKTOK_HANDLE,
      isLive: false,
      roomId: null,
      title: null,
      viewerCount: null,
      profileUrl: TIKTOK_PROFILE_URL,
      liveUrl: TIKTOK_LIVE_URL,
      checkedAt,
      statusSource: 'fallback',
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function getCachedTikTokStatus(): Promise<TikTokLiveStatus> {
  const now = Date.now();
  if (cachedStatus && cachedStatus.expiresAt > now) {
    return cachedStatus.data;
  }
  if (!inFlightCheck) {
    inFlightCheck = fetchTikTokLiveStatus()
      .then((data) => {
        cachedStatus = { data, expiresAt: Date.now() + CACHE_TTL_MS };
        return data;
      })
      .finally(() => {
        inFlightCheck = null;
      });
  }
  return inFlightCheck;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.disable('x-powered-by');

  app.get('/api/tiktok-live', async (_req, res) => {
    try {
      const status = await getCachedTikTokStatus();
      res.setHeader('Cache-Control', 'no-store');
      res.json(status);
    } catch {
      res.status(200).json({
        handle: TIKTOK_HANDLE,
        isLive: false,
        roomId: null,
        title: null,
        viewerCount: null,
        profileUrl: TIKTOK_PROFILE_URL,
        liveUrl: TIKTOK_LIVE_URL,
        checkedAt: new Date().toISOString(),
        statusSource: 'fallback',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const enableHmr = process.env.ENABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: enableHmr ? { server: httpServer } : false,
        ws: enableHmr ? undefined : false,
        watch: enableHmr ? {} : null,
      },
      appType: 'spa',
    });

    if (!enableHmr) {
      app.get('/@vite/client', async (req, res, next) => {
        try {
          const result = await vite.transformRequest(req.originalUrl);
          if (!result?.code) {
            next();
            return;
          }
          const patched = result.code
            .replaceAll('await wsTransport.connect(handlers);', 'return;')
            .replaceAll('await wsTransport.disconnect();', 'return;')
            .replaceAll('wsTransport.send(data);', 'return;');
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.send(patched);
        } catch {
          next();
        }
      });
    }

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
