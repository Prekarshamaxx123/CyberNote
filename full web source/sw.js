// CyberNote 🛡️ - Service Worker for 100% Offline-First PWA Execution
const BASE_PATH = self.location.pathname.replace(/\/sw\.js$/, '') || '';
const CACHE_NAME = 'cybernote-v46-offline-cache';

const ASSETS_TO_CACHE = [
    `${BASE_PATH}/`,
    `${BASE_PATH}/index.html`,
    `${BASE_PATH}/home.html`,
    `${BASE_PATH}/privacy.html`,
    `${BASE_PATH}/terms.html`,
    `${BASE_PATH}/style.css`,
    `${BASE_PATH}/style.css?v=20261213_gh_incremental_v46`,
    `${BASE_PATH}/app.js`,
    `${BASE_PATH}/app.js?v=20261213_gh_incremental_v46`,
    `${BASE_PATH}/manifest.json`,
    `${BASE_PATH}/icons/icon-192.png`,
    `${BASE_PATH}/icons/icon-512.png`
];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return Promise.allSettled(
                ASSETS_TO_CACHE.map((url) => {
                    return cache.add(url).catch((err) => {
                        console.warn('SW pre-cache item warning for', url, err);
                    });
                })
            );
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

async function notifyClientsOfUpdate() {
    try {
        const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of allClients) {
            client.postMessage({ type: 'CYBERNOTE_UPDATE_AVAILABLE' });
        }
    } catch (e) {}
}

async function hasResponseChanged(oldRes, newRes) {
    if (!oldRes || !newRes) return false;
    const oldEtag = oldRes.headers.get('etag');
    const newEtag = newRes.headers.get('etag');
    if (oldEtag && newEtag) return oldEtag !== newEtag;
    const oldLen = oldRes.headers.get('content-length');
    const newLen = newRes.headers.get('content-length');
    if (oldLen && newLen && oldLen !== newLen) return true;
    const oldMod = oldRes.headers.get('last-modified');
    const newMod = newRes.headers.get('last-modified');
    if (oldMod && newMod) return oldMod !== newMod;
    try {
        const [oldTxt, newTxt] = await Promise.all([oldRes.clone().text(), newRes.clone().text()]);
        return oldTxt !== newTxt;
    } catch (e) {
        return false;
    }
}

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Never intercept non-GET requests (POST, PUT, DELETE, PATCH)
    if (event.request.method !== 'GET') {
        return;
    }

    // Bypass Google Auth/Drive APIs and server-side live sync endpoints
    if (
        url.hostname === 'accounts.google.com' ||
        url.hostname === 'apis.google.com' ||
        url.hostname.endsWith('googleapis.com') ||
        url.pathname.startsWith('/api/')
    ) {
        return;
    }

    // Navigation Requests (HTML): Cache-First with background update for instant offline launch
    if (event.request.mode === 'navigate') {
        event.respondWith((async () => {
            const cached = await caches.match(event.request, { ignoreSearch: true }) ||
                           await caches.match(`${BASE_PATH}/index.html`, { ignoreSearch: true }) ||
                           await caches.match(`${BASE_PATH}/`, { ignoreSearch: true });

            const networkUpdate = fetch(event.request)
                .then(async (networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        const copy = networkResponse.clone();
                        const changed = cached ? await hasResponseChanged(cached, networkResponse.clone()) : false;
                        const cache = await caches.open(CACHE_NAME);
                        await cache.put(event.request, copy);
                        if (changed) notifyClientsOfUpdate();
                    }
                    return networkResponse;
                })
                .catch(() => null);

            if (cached) {
                event.waitUntil(networkUpdate);
                return cached;
            }

            const fresh = await networkUpdate;
            if (fresh) return fresh;

            return new Response(
                '<!DOCTYPE html><html><head><meta charset="utf-8"><title>CyberNote Offline</title></head><body style="background:#1e1e2e;color:#cdd6f4;font-family:sans-serif;text-align:center;padding:50px;"><h2>CyberNote Offline</h2><p>Please connect to the internet once to cache the full notebook.</p></body></html>',
                { headers: { 'Content-Type': 'text/html' } }
            );
        })());
        return;
    }

    // Static Assets (same-origin + CDN fonts/styles): Stale-While-Revalidate (instant cache load + background update)
    event.respondWith((async () => {
        const cachedAsset = await caches.match(event.request) ||
                            await caches.match(event.request, { ignoreSearch: true });

        const isCoreAppAsset = url.origin === self.location.origin && /\/(app\.js|style\.css|index\.html)$/.test(url.pathname);
        const networkFetch = fetch(event.request)
            .then(async (networkResponse) => {
                if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
                    const copy = networkResponse.clone();
                    const changed = (cachedAsset && isCoreAppAsset && networkResponse.status === 200)
                        ? await hasResponseChanged(cachedAsset, networkResponse.clone())
                        : false;
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(event.request, copy);
                    if (changed) notifyClientsOfUpdate();
                }
                return networkResponse;
            })
            .catch(() => null);

        if (cachedAsset) {
            event.waitUntil(networkFetch);
            return cachedAsset;
        }

        const fresh = await networkFetch;
        if (fresh) return fresh;
        return new Response('Asset unavailable offline', { status: 503 });
    })());
});
