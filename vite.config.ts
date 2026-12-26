import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command }) => {
  const isBuild = command === 'build';

  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(isBuild
        ? [
            VitePWA({
              registerType: 'autoUpdate',
              includeAssets: [
                'icon.svg',
                'apple-touch-icon.png',
                'pwa-192x192.png',
                'pwa-512x512.png',
                'pwa-maskable-512x512.png',
              ],
              manifest: {
                id: '/',
                name: 'WebCraft Studio',
                short_name: 'WebCraft',
                description:
                  'Offline-first multi-purpose website generator with templates, live customization, and portable ZIP/HTML exports.',
                theme_color: '#0F172A',
                background_color: '#F8FAFC',
                display: 'standalone',
                start_url: '/',
                scope: '/',
                icons: [
                  {
                    src: '/pwa-192x192.png',
                    sizes: '192x192',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/pwa-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/pwa-maskable-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,webp,svg,woff,woff2,json}'],
                maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
                runtimeCaching: [
                  {
                    urlPattern: ({ sameOrigin }) => sameOrigin,
                    handler: 'StaleWhileRevalidate',
                    options: {
                      cacheName: 'webcraft-local-assets',
                    },
                  },
                ],
              },
              devOptions: {
                enabled: false,
              },
            }),
          ]
        : [
            {
              name: 'dev-pwa-guard',
              apply: 'serve',
              resolveId(id) {
                if (id === 'virtual:pwa-register') {
                  return '\0virtual:pwa-register';
                }
                return null;
              },
              load(id) {
                if (id === '\0virtual:pwa-register') {
                  return 'export function registerSW() { return async () => {}; }';
                }
                return null;
              },
              configureServer(server) {
                server.middlewares.use((req, res, next) => {
                  const pathname = req.url?.split('?')[0];
                  // Neutralize any stale cached index.html importing the old vite-plugin-pwa HMR entry or registerSW.js
                  if (
                    pathname === '/@vite-plugin-pwa/pwa-entry-point-loaded' ||
                    pathname === '/registerSW.js'
                  ) {
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
                    res.setHeader('Cache-Control', 'no-store');
                    res.end('export default function registerDevSW() {}\n');
                    return;
                  }
                  // Self-destroy any old dev service worker still registered in a browser
                  if (pathname === '/dev-sw.js' || pathname === '/sw.js') {
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
                    res.setHeader('Cache-Control', 'no-store');
                    res.end(
                      `self.addEventListener('install', () => { self.skipWaiting(); });\n` +
                        `self.addEventListener('activate', (event) => {\n` +
                        `  event.waitUntil((async () => {\n` +
                        `    const keys = await caches.keys();\n` +
                        `    await Promise.all(keys.map((k) => caches.delete(k)));\n` +
                        `    await self.registration.unregister();\n` +
                        `    const clients = await self.clients.matchAll({ type: 'window' });\n` +
                        `    for (const c of clients) { c.navigate(c.url); }\n` +
                        `  })());\n` +
                        `});\n`
                    );
                    return;
                  }
                  next();
                });
              },
            } satisfies Plugin,
          ]),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'jszip'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: false,
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
