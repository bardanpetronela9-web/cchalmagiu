import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import Stripe from 'stripe';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Stripe donation configuration (server-side authoritative rules)
const MIN_DONATION_RON = 30;
const MAX_DONATION_RON = 100_000;
const GIFT_THRESHOLD_RON = 250;
const PRESET_DONATION_AMOUNTS_RON = [30, 50, 100, 200, 250, 400, 500, 1000] as const;
const STRIPE_SESSION_ID_RE = /^cs_(test|live)_[A-Za-z0-9_]+$/;
const SAFE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAFE_HOST_RE = /^[A-Za-z0-9.-]+(?::\d{1,5})?$/;

let cachedStripeKey = '';
let cachedStripeClient: Stripe | null = null;

function getStripeClient(): Stripe | null {
  const key = (process.env.STRIPE_SECRET_KEY || '').trim();
  if (!key) return null;
  if (key !== cachedStripeKey || !cachedStripeClient) {
    cachedStripeKey = key;
    cachedStripeClient = new Stripe(key);
  }
  return cachedStripeClient;
}

// Simple in-memory rate limiter for checkout creation (per IP, 15 req / min)
const checkoutHits = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = checkoutHits.get(ip);
  if (!entry || entry.resetAt <= now) {
    checkoutHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (checkoutHits.size > 1000) {
      for (const [key, val] of checkoutHits.entries()) {
        if (val.resetAt <= now) checkoutHits.delete(key);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQ;
}

function getSafeBaseOrigin(req: express.Request): string | null {
  const envUrl = (process.env.APP_URL || '').trim();
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall back to validated request host
    }
  }
  const rawHost = req.get('host') || '';
  if (!SAFE_HOST_RE.test(rawHost)) return null;
  const proto =
    req.protocol === 'https' ||
    (!rawHost.startsWith('localhost') && !rawHost.startsWith('127.0.0.1'))
      ? 'https'
      : 'http';
  return `${proto}://${rawHost}`;
}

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
  app.set('trust proxy', 1);

  // Stripe configuration status (public metadata only, never exposes secrets)
  app.get('/api/stripe/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: Boolean(getStripeClient()),
      currency: 'RON',
      minAmountRon: MIN_DONATION_RON,
      maxAmountRon: MAX_DONATION_RON,
      giftThresholdRon: GIFT_THRESHOLD_RON,
      presetAmounts: PRESET_DONATION_AMOUNTS_RON,
    });
  });

  // Ensure JSON parser errors on /api/stripe return JSON instead of HTML
  const stripeJsonParser: express.RequestHandler = (req, res, next) => {
    express.json({ limit: '16kb' })(req, res, (err) => {
      if (err) {
        res.status(400).json({
          error: 'INVALID_JSON',
          message: 'Cererea trimisă nu a putut fi citită.',
        });
        return;
      }
      next();
    });
  };

  // Create a hosted Stripe Checkout session for card donations
  app.post(
    '/api/stripe/create-checkout-session',
    stripeJsonParser,
    async (req, res) => {
      res.setHeader('Cache-Control', 'no-store');

      const stripeClient = getStripeClient();
      if (!stripeClient) {
        res.status(503).json({
          error: 'STRIPE_NOT_CONFIGURED',
          message:
            'Plata directă prin Stripe nu este configurată încă pe server (lipsește STRIPE_SECRET_KEY).',
        });
        return;
      }

      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          error: 'RATE_LIMITED',
          message: 'Prea multe încercări. Vă rugăm să așteptați un minut și să încercați din nou.',
        });
        return;
      }

      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const rawAmount = (body as { amountRon?: unknown }).amountRon;
      const amountRon =
        typeof rawAmount === 'number'
          ? rawAmount
          : typeof rawAmount === 'string'
            ? Number(rawAmount.trim().replace(',', '.'))
            : NaN;

      if (!Number.isFinite(amountRon) || amountRon < MIN_DONATION_RON) {
        res.status(400).json({
          error: 'INVALID_AMOUNT',
          message: `Suma minimă pentru plata cu cardul este ${MIN_DONATION_RON} Lei.`,
        });
        return;
      }

      if (amountRon > MAX_DONATION_RON) {
        res.status(400).json({
          error: 'AMOUNT_TOO_HIGH',
          message: `Pentru donații peste ${MAX_DONATION_RON.toLocaleString('ro-RO')} Lei, vă rugăm să folosiți transferul bancar.`,
        });
        return;
      }

      const amountBani = Math.round(amountRon * 100);
      if (amountBani < MIN_DONATION_RON * 100) {
        res.status(400).json({
          error: 'INVALID_AMOUNT',
          message: `Suma minimă pentru plata cu cardul este ${MIN_DONATION_RON} Lei.`,
        });
        return;
      }

      const rawEmail = (body as { donorEmail?: unknown }).donorEmail;
      const donorEmail =
        typeof rawEmail === 'string' && rawEmail.trim() !== ''
          ? rawEmail.trim().slice(0, 180)
          : undefined;

      if (donorEmail && !SAFE_EMAIL_RE.test(donorEmail)) {
        res.status(400).json({
          error: 'INVALID_EMAIL',
          message: 'Adresa de email introdusă nu este validă.',
        });
        return;
      }

      const rawNote = (body as { note?: unknown }).note;
      const noteSuffix =
        typeof rawNote === 'string'
          ? rawNote.trim().replace(/^dona[tț]ie[\s:,-]*/i, '').trim().slice(0, 160)
          : '';
      const note = noteSuffix ? `Donatie ${noteSuffix}` : 'Donatie';

      const baseOrigin = getSafeBaseOrigin(req);
      if (!baseOrigin) {
        res.status(400).json({
          error: 'INVALID_ORIGIN',
          message: 'Nu s-a putut determina adresa de revenire după plată.',
        });
        return;
      }

      const undelemnGiftEligible = amountRon >= GIFT_THRESHOLD_RON;

      try {
        const session = await stripeClient.checkout.sessions.create({
          mode: 'payment',
          submit_type: 'donate',
          locale: 'ro',
          customer_email: donorEmail,
          payment_intent_data: {
            description: note,
            metadata: {
              association: 'Asociația Centru Creștin Hălmagiu',
              cui: '55999818',
              undelemnGiftEligible: undelemnGiftEligible ? 'yes' : 'no',
              note,
            },
          },
          line_items: [
            {
              price_data: {
                currency: 'ron',
                unit_amount: amountBani,
                product_data: {
                  name: 'Donație — Asociația Centru Creștin Hălmagiu',
                  description: undelemnGiftEligible
                    ? `${note} · Include eligibilitate dar recunoștință Undelemn Special Biblic 10 ml`
                    : note,
                },
              },
              quantity: 1,
            },
          ],
          metadata: {
            association: 'Asociația Centru Creștin Hălmagiu',
            cui: '55999818',
            undelemnGiftEligible: undelemnGiftEligible ? 'yes' : 'no',
            note,
          },
          success_url: `${baseOrigin}/donatii?plata=succes&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${baseOrigin}/donatii?plata=anulat`,
        });

        if (!session.url || !session.url.startsWith('https://checkout.stripe.com/')) {
          res.status(502).json({
            error: 'INVALID_CHECKOUT_URL',
            message: 'Stripe nu a returnat un link de plată valid.',
          });
          return;
        }

        res.status(200).json({
          url: session.url,
          sessionId: session.id,
        });
      } catch (err) {
        console.error('Stripe checkout session error:', err instanceof Error ? err.message : 'unknown');
        res.status(502).json({
          error: 'STRIPE_ERROR',
          message:
            'Nu am putut crea sesiunea de plată Stripe. Vă rugăm să verificați conexiunea sau să folosiți luminavietv.ro/doneaza.',
        });
      }
    }
  );

  // Verify Stripe Checkout session status after donor returns
  app.get('/api/stripe/session-status', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    const stripeClient = getStripeClient();
    if (!stripeClient) {
      res.status(503).json({ error: 'STRIPE_NOT_CONFIGURED' });
      return;
    }

    const sessionId = typeof req.query.session_id === 'string' ? req.query.session_id.trim() : '';
    if (!STRIPE_SESSION_ID_RE.test(sessionId)) {
      res.status(400).json({ error: 'INVALID_SESSION_ID' });
      return;
    }

    try {
      const session = await stripeClient.checkout.sessions.retrieve(sessionId);
      const amountRon =
        typeof session.amount_total === 'number' ? session.amount_total / 100 : null;
      res.json({
        paymentStatus: session.payment_status,
        amountRon,
        currency: (session.currency || 'ron').toUpperCase(),
        undelemnGiftEligible:
          session.metadata?.undelemnGiftEligible === 'yes' ||
          (amountRon !== null && amountRon >= GIFT_THRESHOLD_RON),
      });
    } catch {
      res.status(404).json({ error: 'SESSION_NOT_FOUND' });
    }
  });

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

  // Always return JSON for unmatched /api/* routes (never fall through to HTML)
  app.all('/api/*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({ error: 'API_NOT_FOUND' });
  });

  // Explicit SEO static file handlers so dev/prod always return proper MIME types
  app.get('/robots.txt', (_req, res) => {
    const filePath = path.resolve(__dirname, IS_PROD ? 'dist/robots.txt' : 'public/robots.txt');
    if (fs.existsSync(filePath)) {
      res.type('text/plain; charset=utf-8').sendFile(filePath);
    } else {
      res.status(404).type('text/plain').send('Not found');
    }
  });

  app.get('/sitemap.xml', (_req, res) => {
    const filePath = path.resolve(__dirname, IS_PROD ? 'dist/sitemap.xml' : 'public/sitemap.xml');
    if (fs.existsSync(filePath)) {
      res.type('application/xml; charset=utf-8').sendFile(filePath);
    } else {
      res.status(404).type('text/plain').send('Not found');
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
