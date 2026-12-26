import { WebsiteTemplate } from '../../types';
import { secAttr, str } from '../helpers';

export const comingSoonTemplate: WebsiteTemplate = {
  manifest: {
    id: 'coming-soon-001',
    name: 'Coming Soon Launch',
    category: 'utilities',
    description: 'A focused pre-launch page with a live countdown timer, email notification confirmation, and clean social links.',
    version: '1.0.0',
    addedAt: '2026-11-01',
    style: 'minimal',
    layout: 'centered',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#f8fafc', surface: '#e2e8f0', primary: '#0f172a', accent: '#2563eb', text: '#0f172a' },
    fields: [
      { name: 'brand_name', label: 'Brand / Project Name', type: 'text', required: true, default: 'Fieldwork Journal', section: 'hero' },
      { name: 'headline', label: 'Headline', type: 'text', required: true, default: 'Something thoughtful is arriving soon.', section: 'hero' },
      { name: 'message', label: 'Short Description', type: 'textarea', default: 'We are putting the finishing touches on an independent quarterly publication covering architecture, craft, and slow technology.', section: 'hero' },
      { name: 'launch_date', label: 'Target Launch Date', type: 'date', default: '2027-03-01', section: 'hero' },
      { name: 'contact_email', label: 'Contact Email', type: 'email', default: 'hello@fieldwork.example', section: 'footer' },
      { name: 'social_link', label: 'Social Profile URL', type: 'url', default: 'https://example.com', section: 'footer' },
    ],
    sections: [
      { id: 'hero', label: 'Launch Screen', defaultEnabled: true },
      { id: 'footer', label: 'Links', defaultEnabled: true },
    ],
    features: ['responsive', 'countdown', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#0f172a',
      secondaryColor: '#2563eb',
      backgroundColor: '#f8fafc',
      surfaceColor: '#e2e8f0',
      textColor: '#0f172a',
      mutedTextColor: '#475569',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 8,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const brand = str(ctx.data.brand_name, 'Coming Soon');
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<main ${secAttr(ctx, 'hero', 'cs-main wc-three-host')} data-wc-three-host>
        <div class="wc-three-mount" data-wc-three="orbital-astrolabe" aria-hidden="true"></div>
        <div class="cs-scrim" aria-hidden="true"></div>
        <div class="cs-box">
          <p class="cs-brand">${ctx.escapeHtml(brand)}</p>
          <h1>${ctx.escapeHtml(str(ctx.data.headline))}</h1>
          <p class="cs-desc">${ctx.escapeHtml(str(ctx.data.message))}</p>
          ${ctx.data.launch_date ? `<div class="cs-cd" data-launch="${ctx.escapeAttr(ctx.data.launch_date)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>` : ''}
          <form class="cs-form" id="csForm">
            <input type="email" required name="mail" placeholder="Enter your email address" />
            <button type="submit">Notify Me</button>
          </form>
          <p class="cs-msg" id="csMsg" aria-live="polite"></p>
        </div>
      </main>`);
    }
    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'cs-footer')}>
        <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a>
        ${ctx.data.social_link ? `<a href="${ctx.safeUrl(ctx.data.social_link)}" target="_blank" rel="noopener noreferrer">Follow Updates &rarr;</a>` : ''}
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.cs-main { position: relative; min-height: calc(100vh - 80px); display: flex; align-items: center; justify-content: center; padding: 3rem 1.5rem; text-align: center; overflow: hidden; }
.cs-scrim { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(248,250,252,0.82) 0%, rgba(248,250,252,0.38) 65%, rgba(248,250,252,0.68) 100%); pointer-events: none; z-index: 1; }
.cs-box { position: relative; z-index: 2; max-width: 640px; }
.cs-brand { font-size: 0.9rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--wc-secondary); margin-bottom: 1.5rem; }
.cs-box h1 { font-size: clamp(2.2rem, 5.5vw, 3.8rem); font-weight: 400; margin-bottom: 1rem; }
.cs-desc { color: var(--wc-muted); font-size: 1.05rem; margin-bottom: 2.5rem; }
.cs-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2.5rem; padding: 1.25rem; background: var(--wc-surface); border-radius: var(--wc-radius); }
.cs-cd strong { display: block; font-family: "IBM Plex Mono", monospace; font-size: clamp(1.5rem, 3.5vw, 2.2rem); color: var(--wc-primary); }
.cs-cd span { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--wc-muted); }
.cs-form { display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; }
.cs-form input { flex: 1; min-width: 240px; padding: 0.85rem 1rem; border: 1px solid rgba(15,23,42,0.18); border-radius: var(--wc-radius); font: inherit; background: #fff; color: #0f172a; }
.cs-form button { background: var(--wc-primary); color: var(--wc-btn-text); border: none; padding: 0.85rem 1.6rem; border-radius: var(--wc-radius); font: inherit; font-weight: 600; cursor: pointer; }
.cs-msg { margin-top: 0.9rem; font-size: 0.9rem; color: var(--wc-secondary); min-height: 1.2em; }
.cs-footer { padding: 1.5rem 2rem; border-top: 1px solid rgba(15,23,42,0.08); display: flex; justify-content: center; gap: 2rem; font-size: 0.9rem; color: var(--wc-muted); }
.cs-footer a { text-decoration: none; }
@media (max-width: 520px) { .cs-cd { grid-template-columns: repeat(2, 1fr); } }
`,
  js: `
(function () {
  var cd = document.querySelector('[data-launch]');
  if (cd) {
    var t = new Date(cd.getAttribute('data-launch') + 'T00:00:00').getTime();
    function tick() {
      var diff = Math.max(0, t - Date.now());
      cd.querySelector('[data-u="d"]').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      cd.querySelector('[data-u="h"]').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      cd.querySelector('[data-u="m"]').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      cd.querySelector('[data-u="s"]').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    }
    tick(); setInterval(tick, 1000);
  }
  /* Notify form submission handled by global WebCraft form runtime (Forms & Bookings settings) */
})();
`,
};
