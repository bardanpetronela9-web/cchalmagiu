import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_INFO } from '../data/siteConfig';

const ALERTS_KEY = 'cc_halmagiu_tiktok_alerts_v1';
const LAST_NOTIFIED_KEY = 'cc_halmagiu_tiktok_last_notified_v1';
const POLL_INTERVAL_MS = 60_000;

export interface TikTokLiveState {
  isLive: boolean;
  roomId: string | null;
  title: string | null;
  viewerCount: number | null;
  checkedAt: string | null;
  checking: boolean;
  statusSource: 'live_check' | 'fallback' | 'initial';
}

export type NotificationStatus = 'supported' | 'granted' | 'denied' | 'unsupported';

function getNotificationStatus(): NotificationStatus {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return 'supported';
}

async function sendBrowserNotification(title: string, body: string, url: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  try {
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration && 'showNotification' in registration) {
        await registration.showNotification(title, {
          body,
          icon: './pwa-192x192.png',
          badge: './pwa-192x192.png',
          tag: 'tiktok-live-alert',
          data: { url },
        });
        return;
      }
    }
    const notif = new Notification(title, {
      body,
      icon: './pwa-192x192.png',
      tag: 'tiktok-live-alert',
    });
    notif.onclick = () => {
      window.focus();
      window.location.assign(url);
      notif.close();
    };
  } catch {
    // Ignore browser notification restrictions silently
  }
}

export function useTikTokLiveNotifications() {
  const [liveState, setLiveState] = useState<TikTokLiveState>({
    isLive: false,
    roomId: null,
    title: null,
    viewerCount: null,
    checkedAt: null,
    checking: true,
    statusSource: 'initial',
  });

  const [alertsEnabled, setAlertsEnabled] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(ALERTS_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [notifStatus, setNotifStatus] = useState<NotificationStatus>(() =>
    getNotificationStatus()
  );
  const [feedback, setFeedback] = useState<string>('');
  const wasLiveRef = useRef<boolean>(false);
  const apiUnavailableRef = useRef<boolean>(false);

  const checkLiveStatus = useCallback(async () => {
    if (apiUnavailableRef.current) {
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('.github.io')
    ) {
      apiUnavailableRef.current = true;
      setLiveState((prev) => ({
        ...prev,
        checking: false,
        statusSource: 'fallback',
      }));
      return;
    }

    setLiveState((prev) => ({ ...prev, checking: true }));
    try {
      const res = await fetch('/api/tiktok-live', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (res.status === 404 || res.status === 405) {
        apiUnavailableRef.current = true;
        setLiveState((prev) => ({
          ...prev,
          checking: false,
          statusSource: 'fallback',
        }));
        return;
      }
      if (!res.ok) throw new Error('status');
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        apiUnavailableRef.current = true;
        setLiveState((prev) => ({
          ...prev,
          checking: false,
          statusSource: 'fallback',
        }));
        return;
      }
      const data = await res.json();

      const isConfirmedCheck = data?.statusSource === 'live_check';
      const nextIsLive = isConfirmedCheck && Boolean(data?.isLive);
      const nextRoomId = typeof data?.roomId === 'string' ? data.roomId : null;
      const nextTitle = typeof data?.title === 'string' ? data.title : null;
      const nextViewerCount =
        typeof data?.viewerCount === 'number' ? data.viewerCount : null;

      setLiveState({
        isLive: nextIsLive,
        roomId: nextRoomId,
        title: nextTitle,
        viewerCount: nextViewerCount,
        checkedAt:
          typeof data?.checkedAt === 'string'
            ? data.checkedAt
            : new Date().toISOString(),
        checking: false,
        statusSource: data?.statusSource === 'live_check' ? 'live_check' : 'fallback',
      });

      // Notify only when transitioning to LIVE and not already notified for this session/room
      if (nextIsLive && !wasLiveRef.current) {
        const keyId = nextRoomId || `live-${new Date().toISOString().slice(0, 13)}`;
        let lastNotified = '';
        try {
          lastNotified = window.localStorage.getItem(LAST_NOTIFIED_KEY) || '';
        } catch {
          lastNotified = '';
        }

        if (alertsEnabled && getNotificationStatus() === 'granted' && lastNotified !== keyId) {
          try {
            window.localStorage.setItem(LAST_NOTIFIED_KEY, keyId);
          } catch {
            // Ignore storage restrictions
          }
          await sendBrowserNotification(
            'Centru Creștin Hălmagiu este LIVE!',
            nextTitle || `Canalul ${SITE_INFO.tiktokHandle} emite acum în direct pe TikTok.`,
            SITE_INFO.tiktokLiveUrl
          );
        }
      }

      wasLiveRef.current = nextIsLive;
    } catch {
      setLiveState((prev) => ({
        ...prev,
        checking: false,
        statusSource: 'fallback',
      }));
    }
  }, [alertsEnabled]);

  useEffect(() => {
    void checkLiveStatus();
    const timer = window.setInterval(() => {
      void checkLiveStatus();
    }, POLL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [checkLiveStatus]);

  const enableAlerts = async () => {
    setFeedback('');
    const currentStatus = getNotificationStatus();
    setNotifStatus(currentStatus);

    if (currentStatus === 'unsupported') {
      setFeedback(
        'Acest browser nu suportă notificări web directe. Salvează pagina pe ecranul telefonului sau urmărește-ne direct pe TikTok.'
      );
      return;
    }

    if (currentStatus === 'denied') {
      setFeedback(
        'Notificările sunt blocate din setările browserului. Le poți permite din setările site-ului.'
      );
      return;
    }

    try {
      const permission =
        currentStatus === 'granted'
          ? 'granted'
          : await Notification.requestPermission();
      const updated = getNotificationStatus();
      setNotifStatus(updated);

      if (permission === 'granted') {
        setAlertsEnabled(true);
        try {
          window.localStorage.setItem(ALERTS_KEY, 'true');
        } catch {
          // Ignore storage restrictions
        }
        setFeedback('Notificările LIVE au fost activate pe acest dispozitiv.');
        await sendBrowserNotification(
          'Notificări activate — Centru Creștin Hălmagiu',
          `Te vom anunța când ${SITE_INFO.tiktokHandle} începe să emită LIVE pe TikTok.`,
          SITE_INFO.tiktokProfileUrl
        );
      } else {
        setFeedback('Nu am primit permisiunea pentru notificări pe acest dispozitiv.');
      }
    } catch {
      setFeedback('Nu am putut activa notificările în acest moment.');
    }
  };

  const disableAlerts = () => {
    setAlertsEnabled(false);
    try {
      window.localStorage.setItem(ALERTS_KEY, 'false');
    } catch {
      // Ignore storage restrictions
    }
    setFeedback('Notificările LIVE au fost dezactivate.');
  };

  return {
    liveState,
    alertsEnabled,
    notifStatus,
    feedback,
    checkLiveStatus,
    enableAlerts,
    disableAlerts,
  };
}
