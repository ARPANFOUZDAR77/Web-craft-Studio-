import { WebsiteTemplate } from '../../types';
import { list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const productLandingTemplate: WebsiteTemplate = {
  manifest: {
    id: 'product-landing-001',
    name: 'Product Launch Page',
    category: 'products',
    description: 'A sleek industrial hardware or software product page with studio showcase image, key features, pricing tiers, and interactive FAQ accordion.',
    version: '1.0.0',
    addedAt: '2026-10-30',
    style: 'minimal',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.productHardware,
    thumbnailPalette: { bg: '#ffffff', surface: '#f4f6f8', primary: '#111827', accent: '#2563eb', text: '#111827' },
    fields: [
      { name: 'product_name', label: 'Product Name', type: 'text', required: true, default: 'Monolith Dial One', section: 'hero' },
      { name: 'headline', label: 'Headline', type: 'text', required: true, default: 'Tactile desktop control carved from solid aluminum.', section: 'hero' },
      { name: 'subheadline', label: 'Description', type: 'textarea', default: 'Precision rotary encoder with programmable detents for video timelines, audio stems, and CAD viewports. Works natively over USB-C or Bluetooth.', section: 'hero' },
      { name: 'product_image', label: 'Product Photograph', type: 'image', default: LOCAL_ASSETS.productHardware, section: 'hero' },
      { name: 'price', label: 'Starting Price', type: 'text', default: '$229 USD', section: 'hero' },
      { name: 'features', label: 'Key Features', type: 'repeatable', section: 'features', itemLabel: 'Feature', default: [
        { title: 'Weighted Bearing', description: 'Custom dual-ball stainless steel resistance tuned for frame-by-frame scrubbing.' },
        { title: '30-Day Battery', description: 'Recharge fully in 45 minutes with zero proprietary cables.' },
        { title: 'Offline Configurator', description: 'Save custom keymaps directly inside onboard flash memory.' },
      ], itemFields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ] },
      { name: 'faqs', label: 'FAQ', type: 'repeatable', section: 'faq', itemLabel: 'Question', default: [
        { q: 'Does it require background cloud software?', a: 'No. Profiles are stored directly on the hardware and switch instantly.' },
        { q: 'Which operating systems are supported?', a: 'macOS 13+, Windows 11, and modern Linux desktop distributions.' },
      ], itemFields: [
        { name: 'q', label: 'Question', type: 'text', required: true },
        { name: 'a', label: 'Answer', type: 'textarea', required: true },
      ] },
      { name: 'cta_email', label: 'Support / Pre-order Email', type: 'email', default: 'sales@monolith.example', section: 'footer' },
    ],
    sections: [
      { id: 'hero', label: 'Product Hero', defaultEnabled: true },
      { id: 'features', label: 'Key Features', defaultEnabled: true },
      { id: 'faq', label: 'FAQ Accordion', optional: true, defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'faq-accordion', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#111827',
      secondaryColor: '#2563eb',
      backgroundColor: '#ffffff',
      surfaceColor: '#f4f6f8',
      textColor: '#111827',
      mutedTextColor: '#4b5563',
      buttonTextColor: '#ffffff',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.productHardware],
  renderHtml: (ctx) => {
    const prod = str(ctx.data.product_name, 'Product');
    const img = ctx.resolveImage(ctx.data.product_image, LOCAL_ASSETS.productHardware);
    const features = list(ctx.data.features);
    const faqs = list(ctx.data.faqs);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'pr-hero')}>
        <div class="pr-wrap pr-hero-grid">
          <div>
            <p class="pr-kicker">${ctx.escapeHtml(prod)} · ${ctx.escapeHtml(str(ctx.data.price))}</p>
            <h1>${ctx.escapeHtml(str(ctx.data.headline))}</h1>
            <p class="pr-lead">${ctx.escapeHtml(str(ctx.data.subheadline))}</p>
            <div class="pr-actions"><a href="mailto:${ctx.escapeAttr(ctx.data.cta_email)}" class="pr-btn">Reserve Now</a><a href="#features" class="pr-link">Specifications &rarr;</a></div>
          </div>
          <div class="pr-stage wc-three-host" data-wc-three-host>
            ${img ? `<img class="pr-img wc-three-fallback wc-three-hide-when-ready" src="${ctx.escapeAttr(img)}" alt="${ctx.escapeAttr(prod)}" />` : ''}
            <div class="wc-three-mount wc-three-interactive" data-wc-three="hardware-dial" aria-hidden="true"></div>
          </div>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('features') && features.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'features', 'pr-sec pr-surface')}>
        <div class="pr-wrap">
          <h2>Built for Daily Focus</h2>
          <div class="pr-grid">
            ${features.map((f) => `<div class="pr-card"><h3>${ctx.escapeHtml(f.title)}</h3><p>${ctx.escapeHtml(f.description)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'pr-sec')}>
        <div class="pr-narrow">
          <h2>Frequently Asked Questions</h2>
          <div class="pr-faq">
            ${faqs.map((item) => `<details><summary>${ctx.escapeHtml(item.q)}</summary><p>${ctx.escapeHtml(item.a)}</p></details>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'pr-footer')}><div class="pr-wrap pr-foot"><span>${ctx.escapeHtml(prod)}</span><a href="mailto:${ctx.escapeAttr(ctx.data.cta_email)}">${ctx.escapeHtml(str(ctx.data.cta_email))}</a></div></footer>`);
    }
    return parts.join('\n');
  },
  css: `
.pr-wrap { max-width: 1140px; margin: 0 auto; padding: 0 1.5rem; }
.pr-narrow { max-width: 720px; margin: 0 auto; padding: 0 1.5rem; }
.pr-hero { padding: var(--wc-space) 0; }
.pr-hero-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 3rem; align-items: center; }
.pr-kicker { font-family: "IBM Plex Mono", monospace; font-size: 0.85rem; color: var(--wc-secondary); margin-bottom: 1rem; }
.pr-hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.4rem); font-weight: 700; letter-spacing: -0.03em; margin-bottom: 1rem; }
.pr-lead { color: var(--wc-muted); font-size: 1.05rem; margin-bottom: 2rem; }
.pr-actions { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.pr-btn { background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.8rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; }
.pr-link { color: var(--wc-primary); text-decoration: none; font-weight: 500; }
.pr-stage { position: relative; width: 100%; aspect-ratio: 16/10; border-radius: var(--wc-radius); overflow: hidden; background: radial-gradient(circle at 50% 40%, #f1f5f9 0%, #e2e8f0 100%); border: 1px solid rgba(17,24,39,0.08); }
.pr-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: var(--wc-radius); }
.pr-sec { padding: var(--wc-space) 0; }
.pr-surface { background: var(--wc-surface); }
.pr-sec h2 { font-size: 1.8rem; font-weight: 700; margin-bottom: 2rem; }
.pr-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.pr-card { background: var(--wc-bg); padding: 1.75rem; border-radius: var(--wc-radius); border: 1px solid rgba(17,24,39,0.08); }
.pr-card h3 { font-size: 1.15rem; margin-bottom: 0.6rem; }
.pr-card p { color: var(--wc-muted); font-size: 0.94rem; }
.pr-faq details { border-bottom: 1px solid rgba(17,24,39,0.12); padding: 1.15rem 0; }
.pr-faq summary { font-weight: 600; cursor: pointer; font-size: 1.02rem; }
.pr-faq p { color: var(--wc-muted); margin-top: 0.7rem; font-size: 0.95rem; }
.pr-footer { padding: 2rem 0; border-top: 1px solid rgba(17,24,39,0.08); font-size: 0.9rem; color: var(--wc-muted); }
.pr-foot { display: flex; justify-content: space-between; }
.pr-foot a { color: var(--wc-secondary); text-decoration: none; }
@media (max-width: 780px) { .pr-hero-grid, .pr-grid { grid-template-columns: 1fr; } }
`,
  js: `/* Native HTML details handles FAQ smoothly */`,
};
