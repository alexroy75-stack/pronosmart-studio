// HC-202: PronoSmart Studio Service Worker — Rich Neon Push Notifications (Banner + Azioni Rapide + Vibrazione)
const SW_VERSION = '20270101_hc202';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

function resolvePushTheme(payload) {
  const txt = `${payload.title || ''} ${payload.body || ''} ${payload.url || ''}`.toLowerCase();
  const base = self.location.origin;

  if (/\b(radar|live|alert|rosso|espuls|assedio|over\s*\d|0-0)\b/i.test(txt)) {
    return {
      image: `${base}/assets/push-banner-radar.jpg?v=${SW_VERSION}`,
      tag: 'pronosmart-radar-live',
      vibrate: [160, 70, 160, 70, 220],
      primaryAction: '🚨 Apri Radar Live',
    };
  }
  if (/\b(vinta|persa|refert|esito|chiusa|vinto|promo)\b|[✓✕✅❌]/i.test(txt)) {
    return {
      image: `${base}/assets/push-banner-win.jpg?v=${SW_VERSION}`,
      tag: 'pronosmart-settlement',
      vibrate: [180, 80, 180],
      primaryAction: '📊 Vedi Esito',
    };
  }
  return {
    image: `${base}/assets/push-banner-slip.jpg?v=${SW_VERSION}`,
    tag: 'pronosmart-update',
    vibrate: [140, 60, 140],
    primaryAction: '🚀 Apri PronoSmart',
  };
}

self.addEventListener('push', (event) => {
  let payload = {
    title: '⚡ PronoSmart Studio',
    body: 'Hai un nuovo aggiornamento sulle tue giocate.',
    url: './',
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    }
  } catch {
    if (event.data) payload.body = event.data.text();
  }

  const theme = resolvePushTheme(payload);
  const base = self.location.origin;

  event.waitUntil(
    self.registration.showNotification(payload.title || '⚡ PronoSmart Studio', {
      body: payload.body || '',
      icon: `${base}/icons/icon-192.png`,
      badge: `${base}/icons/icon-192.png`,
      image: payload.image || theme.image,
      vibrate: theme.vibrate,
      timestamp: Date.now(),
      tag: payload.tag || theme.tag,
      renotify: true,
      actions: [
        { action: 'open', title: theme.primaryAction },
        { action: 'dismiss', title: '✕ Chiudi' },
      ],
      data: { url: payload.url || './' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'dismiss') return;
  const targetUrl = new URL(event.notification?.data?.url || './', self.location.href).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('navigate' in client && (targetUrl.includes('openPlan=') || targetUrl.includes('openAdmin='))) {
          return client.navigate(targetUrl).then((c) => (c && 'focus' in c ? c.focus() : null));
        }
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
      return null;
    })
  );
});
