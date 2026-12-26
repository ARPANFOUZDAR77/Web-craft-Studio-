import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register Service Worker in production builds for offline caching and PWA installability
if (import.meta.env.PROD) {
  registerSW({
    immediate: true,
  });
} else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  // Self-heal browsers that previously cached the old dev service worker
  (async () => {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      const hadSW = regs.length > 0;
      await Promise.all(regs.map((reg) => reg.unregister().catch(() => false)));
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key).catch(() => false)));
      }
      if (hadSW) {
        const flag = 'wc_dev_sw_cleaned';
        if (!sessionStorage.getItem(flag)) {
          sessionStorage.setItem(flag, '1');
          window.location.reload();
        }
      }
    } catch {
      // Ignore cleanup errors in restricted browser contexts
    }
  })();
}

createRoot(document.getElementById('root')!).render(<App />);
