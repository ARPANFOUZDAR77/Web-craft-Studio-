import { WebsiteTemplate } from '../../types';
import { list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const photographerDarkTemplate: WebsiteTemplate = {
  manifest: {
    id: 'photographer-dark-001',
    name: 'Monochrome Gallery',
    category: 'portfolio',
    description: 'A moody dark-canvas photography portfolio with full-bleed editorial frames, interactive lightbox viewing, and booking inquiries.',
    version: '1.0.0',
    addedAt: '2026-10-08',
    style: 'dark',
    layout: 'gallery-grid',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.photoLandscape,
    thumbnailPalette: { bg: '#0c0d0f', surface: '#16181c', primary: '#f4f4f5', accent: '#a1a1aa', text: '#f4f4f5' },
    fields: [
      { name: 'photographer', label: 'Photographer / Studio Name', type: 'text', required: true, default: 'Soren Lindqvist', section: 'hero' },
      { name: 'subtitle', label: 'Specialty', type: 'text', default: 'Landscape & Documentary Photography · Oslo', section: 'hero' },
      { name: 'hero_photo', label: 'Featured Photograph', type: 'image', default: LOCAL_ASSETS.photoLandscape, section: 'hero' },
      { name: 'statement', label: 'Artist Statement', type: 'textarea', default: 'Working primarily with natural dawn light and medium-format film, my work examines quiet northern coastlines, mountain weather, and solitary human structures.', section: 'about' },
      { name: 'gallery', label: 'Portfolio Works', type: 'repeatable', section: 'gallery', itemLabel: 'Photograph', default: [
        { title: 'Dawn Over Senja', location: 'Northern Norway, 2026', image: LOCAL_ASSETS.photoLandscape },
        { title: 'Atlantic Terrace', location: 'Madeira, 2025', image: LOCAL_ASSETS.travelCoast },
        { title: 'Still Courtyard', location: 'Provence, 2025', image: LOCAL_ASSETS.weddingHero },
      ], itemFields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'location', label: 'Location / Year', type: 'text' },
        { name: 'image', label: 'Image', type: 'image' },
      ] },
      { name: 'email', label: 'Booking Email', type: 'email', required: true, default: 'studio@sorenphoto.example', section: 'contact' },
      { name: 'instagram', label: 'Instagram URL', type: 'url', default: 'https://instagram.com', section: 'contact' },
    ],
    sections: [
      { id: 'hero', label: 'Full-Bleed Hero', defaultEnabled: true },
      { id: 'gallery', label: 'Exhibition Grid', defaultEnabled: true },
      { id: 'about', label: 'Artist Statement', optional: true, defaultEnabled: true },
      { id: 'contact', label: 'Booking & Print Inquiries', defaultEnabled: true },
    ],
    features: ['responsive', 'gallery', 'lightbox'],
    defaultTheme: {
      primaryColor: '#f4f4f5',
      secondaryColor: '#a1a1aa',
      backgroundColor: '#0c0d0f',
      surfaceColor: '#16181c',
      textColor: '#f4f4f5',
      mutedTextColor: '#a1a1aa',
      buttonTextColor: '#0c0d0f',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 2,
      sectionSpacing: 'relaxed',
    },
  },
  assets: [LOCAL_ASSETS.photoLandscape, LOCAL_ASSETS.travelCoast, LOCAL_ASSETS.weddingHero],
  renderHtml: (ctx) => {
    const name = str(ctx.data.photographer, 'Studio Name');
    const heroImg = ctx.resolveImage(ctx.data.hero_photo, LOCAL_ASSETS.photoLandscape);
    const items = list(ctx.data.gallery);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'ph-hero')}>
        ${heroImg ? `<img class="ph-hero-bg" src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(name)}" />` : ''}
        <div class="ph-scrim"></div>
        <nav class="ph-nav">
          <span>${ctx.escapeHtml(name)}</span>
          <div><a href="#gallery">Archive</a><a href="#about">About</a><a href="#contact">Inquiries</a></div>
        </nav>
        <div class="ph-hero-copy">
          <h1>${ctx.escapeHtml(name)}</h1>
          <p>${ctx.escapeHtml(str(ctx.data.subtitle))}</p>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('gallery') && items.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'gallery', 'ph-sec')}>
        <div class="ph-wrap">
          <div class="ph-grid">
            ${items.map((it) => {
              const src = ctx.resolveImage(it.image, LOCAL_ASSETS.photoLandscape);
              return `<figure class="ph-item" data-lightbox="${ctx.escapeAttr(src)}" data-caption="${ctx.escapeAttr(`${str(it.title)} — ${str(it.location)}`)}">
                <img src="${ctx.escapeAttr(src)}" alt="${ctx.escapeAttr(it.title)}" />
                <figcaption><strong>${ctx.escapeHtml(it.title)}</strong><span>${ctx.escapeHtml(it.location)}</span></figcaption>
              </figure>`;
            }).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('about')) {
      parts.push(`<section ${secAttr(ctx, 'about', 'ph-sec ph-surface')}>
        <div class="ph-narrow">
          <h2>Statement</h2>
          <p>${ctx.escapeHtml(str(ctx.data.statement))}</p>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'ph-footer')}>
        <div class="ph-wrap ph-foot-in">
          <div>
            <h2>Prints &amp; Commissions</h2>
            <a href="mailto:${ctx.escapeAttr(ctx.data.email)}" class="ph-mail">${ctx.escapeHtml(str(ctx.data.email))}</a>
          </div>
          ${ctx.data.instagram ? `<a href="${ctx.safeUrl(ctx.data.instagram)}" target="_blank" rel="noopener noreferrer" class="ph-ext">Instagram &rarr;</a>` : ''}
        </div>
      </footer>
      <div class="ph-lightbox" id="phLightbox" role="dialog" aria-modal="true" hidden>
        <button type="button" id="phClose" aria-label="Close">&times;</button>
        <img id="phLbImg" src="" alt="" />
        <p id="phLbCap"></p>
      </div>`);
    }
    return parts.join('\n');
  },
  css: `
.ph-hero { position: relative; min-height: 82vh; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
.ph-hero-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ph-scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgba(12,13,15,0.88) 0%, rgba(12,13,15,0.28) 55%, rgba(12,13,15,0.55) 100%); }
.ph-nav { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 2.5rem; font-size: 0.9rem; }
.ph-nav div { display: flex; gap: 1.75rem; }
.ph-nav a { text-decoration: none; color: rgba(255,255,255,0.85); }
.ph-hero-copy { position: relative; z-index: 2; padding: 3rem 2.5rem; max-width: 720px; }
.ph-hero-copy h1 { font-size: clamp(2.6rem, 6vw, 4.5rem); font-weight: 400; letter-spacing: -0.01em; margin-bottom: 0.75rem; color: #fff; }
.ph-hero-copy p { font-size: 1rem; color: rgba(255,255,255,0.78); }
.ph-wrap { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.ph-narrow { max-width: 680px; margin: 0 auto; padding: 0 2rem; }
.ph-sec { padding: var(--wc-space) 0; }
.ph-surface { background: var(--wc-surface); }
.ph-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.ph-item { margin: 0; cursor: zoom-in; }
.ph-item img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: var(--wc-radius); transition: opacity 0.25s; }
.ph-item:hover img { opacity: 0.82; }
.ph-item figcaption { display: flex; justify-content: space-between; gap: 0.75rem; margin-top: 0.75rem; font-size: 0.85rem; }
.ph-item figcaption span { color: var(--wc-muted); }
.ph-narrow h2 { font-size: 1.75rem; font-weight: 400; margin-bottom: 1.25rem; }
.ph-narrow p { font-size: 1.15rem; line-height: 1.85; color: var(--wc-muted); }
.ph-footer { padding: 4.5rem 0; border-top: 1px solid rgba(255,255,255,0.1); }
.ph-foot-in { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
.ph-footer h2 { font-size: 1.6rem; font-weight: 400; margin-bottom: 0.65rem; }
.ph-mail { font-size: 1.2rem; text-decoration: none; border-bottom: 1px solid var(--wc-primary); padding-bottom: 2px; }
.ph-ext { text-decoration: none; color: var(--wc-muted); }
.ph-lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.94); z-index: 50; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; }
.ph-lightbox[hidden] { display: none; }
.ph-lightbox img { max-width: 90vw; max-height: 78vh; object-fit: contain; }
.ph-lightbox p { color: rgba(255,255,255,0.8); margin-top: 1rem; font-size: 0.92rem; }
.ph-lightbox button { position: absolute; top: 1.25rem; right: 1.75rem; background: none; border: none; color: #fff; font-size: 2.2rem; cursor: pointer; }
@media (max-width: 780px) {
  .ph-grid { grid-template-columns: 1fr; }
  .ph-nav { padding: 1.25rem; }
}
`,
  js: `
(function () {
  var lb = document.getElementById('phLightbox');
  var img = document.getElementById('phLbImg');
  var cap = document.getElementById('phLbCap');
  var close = document.getElementById('phClose');
  if (!lb || !img || !cap) return;
  document.querySelectorAll('[data-lightbox]').forEach(function (el) {
    el.addEventListener('click', function () {
      img.src = el.getAttribute('data-lightbox');
      cap.textContent = el.getAttribute('data-caption') || '';
      lb.hidden = false;
    });
  });
  function hide() { lb.hidden = true; img.src = ''; }
  if (close) close.addEventListener('click', hide);
  lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
})();
`,
};
