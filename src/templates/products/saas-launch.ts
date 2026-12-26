import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const saasLaunchTemplate: WebsiteTemplate = {
  manifest: {
    id: 'saas-launch-001',
    name: 'SaaS Product Launch',
    category: 'products',
    description: 'Clean software and app launch page with hero showcase, capability highlights, transparent pricing tiers, and interactive waitlist.',
    style: 'minimal',
    layout: 'split-hero',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'faq', 'newsletter', '3d-webgl'],
    threejs: true,
    thumbnailImage: LOCAL_ASSETS.saasWorkspace,
    thumbnailPalette: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      primary: '#0F172A',
      accent: '#2563EB',
      text: '#0F172A',
    },
    defaultTheme: {
      primaryColor: '#0F172A',
      secondaryColor: '#2563EB',
      backgroundColor: '#F8FAFC',
      surfaceColor: '#FFFFFF',
      textColor: '#0F172A',
      mutedTextColor: '#475569',
      buttonTextColor: '#FFFFFF',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Hero Showcase', defaultEnabled: true },
      { id: 'features', label: 'Capabilities', defaultEnabled: true },
      { id: 'pricing', label: 'Pricing Tiers', optional: true, defaultEnabled: true },
      { id: 'faq', label: 'FAQ Accordion', optional: true, defaultEnabled: true },
      { id: 'cta', label: 'Early Access & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'brand', label: 'Product Name', type: 'text', required: true, section: 'hero', default: 'Cadence Notes' },
      { name: 'headline', label: 'Headline', type: 'text', required: true, section: 'hero', default: 'Clear project notes without the sprawl.' },
      { name: 'subheadline', label: 'Subheadline', type: 'textarea', section: 'hero', default: 'A fast, local-first workspace for product teams to write specs, track decisions, and ship calm releases on schedule.' },
      { name: 'hero_image', label: 'Product Visual', type: 'image', section: 'hero', default: LOCAL_ASSETS.saasWorkspace },
      {
        name: 'features',
        label: 'Capabilities',
        type: 'repeatable',
        section: 'features',
        itemLabel: 'Feature',
        itemFields: [
          { name: 'title', label: 'Title', type: 'text', required: true, default: 'Feature Title' },
          { name: 'desc', label: 'Description', type: 'textarea', default: 'Clear explanation of how it helps teams.' },
        ],
        default: [
          { title: 'Instant Offline Search', desc: 'Filter hundreds of specs and meeting logs in milliseconds with zero waiting on remote servers.' },
          { title: 'Structured Decision Logs', desc: 'Keep the context behind every technical trade-off cleanly indexed beside the work it shaped.' },
          { title: 'Plain Markdown Exports', desc: 'Take your entire team archive anywhere as clean, readable Markdown folders whenever you choose.' },
          { title: 'Quiet Review Cycles', desc: 'Async comments and clear approval states replace noisy status meetings every Monday morning.' },
        ],
      },
      {
        name: 'plans',
        label: 'Pricing Plans',
        type: 'repeatable',
        section: 'pricing',
        itemLabel: 'Plan',
        itemFields: [
          { name: 'name', label: 'Plan Name', type: 'text', default: 'Starter' },
          { name: 'price', label: 'Price', type: 'text', default: '$0' },
          { name: 'detail', label: 'Details', type: 'textarea', default: 'Local workspace · Unlimited notes · Markdown export' },
        ],
        default: [
          { name: 'For Solo Builders', price: '$0 / mo', detail: 'Unlimited local workspaces, offline search, and plain Markdown export.' },
          { name: 'For Small Teams', price: '$12 / seat', detail: 'Shared decision logs, version history, and encrypted cloud sync.' },
          { name: 'For Organizations', price: '$29 / seat', detail: 'Custom retention policies, audit exports, and priority onboarding.' },
        ],
      },
      {
        name: 'faqs',
        label: 'FAQ Items',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', default: 'Does it work offline?' },
          { name: 'a', label: 'Answer', type: 'textarea', default: 'Yes, every note lives locally on your device first.' },
        ],
        default: [
          { q: 'Does Cadence work completely offline?', a: 'Yes. All workspaces are stored locally first and open immediately without an internet connection.' },
          { q: 'Can we export our notes later?', a: 'Export everything as standard Markdown files and attached folders with one click—no proprietary lock-in.' },
        ],
      },
      { name: 'cta_heading', label: 'Bottom CTA Heading', type: 'text', section: 'cta', default: 'Ready for a calmer workspace?' },
      { name: 'contact_email', label: 'Contact Email', type: 'email', section: 'cta', default: 'hello@cadencenotes.example' },
    ],
  },
  assets: [LOCAL_ASSETS.saasWorkspace],
  renderHtml: (ctx) => {
    const brand = ctx.escapeHtml(str(ctx.data.brand, 'Cadence Notes'));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const sub = ctx.escapeHtml(str(ctx.data.subheadline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.saasWorkspace));
    const features = list(ctx.data.features);
    const plans = list(ctx.data.plans);
    const faqs = list(ctx.data.faqs);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'sa-hero')}>
          <nav class="sa-nav">
            <a class="sa-brand" href="#hero">${brand}</a>
            <div class="sa-links">
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </div>
            <a href="#cta" class="sa-nav-cta">Request Access</a>
          </nav>
          <div class="sa-split">
            <div class="sa-copy sa-rev">
              <h1>${headline}</h1>
              <p>${sub}</p>
              <div class="sa-actions">
                <a href="#cta" class="sa-btn-p">Join Early Access</a>
                <a href="#features" class="sa-btn-s">See Capabilities</a>
              </div>
            </div>
            <div class="sa-media sa-rev wc-three-host" data-wc-three-host style="transition-delay:.12s">
              <img class="wc-three-fallback wc-three-hide-when-ready" src="${heroImg}" alt="${brand} workspace preview" data-lightbox />
              <div class="wc-three-mount wc-three-interactive" data-wc-three="glass-layers" aria-hidden="true"></div>
            </div>
          </div>
        </header>`
      : '';

    const featSec = ctx.isSectionEnabled('features') && features.length
      ? `<section ${secAttr(ctx, 'features', 'sa-sec sa-surface')}>
          <div class="sa-wrap">
            <div class="sa-sec-head sa-rev">
              <h2>Designed around focus</h2>
              <p>Everything your team needs to document clearly, nothing to slow you down.</p>
            </div>
            <div class="sa-f-grid">
              ${features.map((f, idx) => `
                <article class="sa-f-card sa-rev" style="transition-delay:${idx * 0.06}s">
                  <span class="sa-idx">0${idx + 1}</span>
                  <h3>${ctx.escapeHtml(str(f.title))}</h3>
                  <p>${ctx.escapeHtml(str(f.desc))}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const priceSec = ctx.isSectionEnabled('pricing') && plans.length
      ? `<section ${secAttr(ctx, 'pricing', 'sa-sec')}>
          <div class="sa-wrap">
            <div class="sa-sec-head sa-rev">
              <h2>Simple, predictable pricing</h2>
              <p>Start free locally. Upgrade only when your team needs sync.</p>
            </div>
            <div class="sa-p-grid">
              ${plans.map((p, idx) => `
                <div class="sa-p-card sa-rev ${idx === 1 ? 'is-featured' : ''}" style="transition-delay:${idx * 0.08}s">
                  <div class="sa-p-name">${ctx.escapeHtml(str(p.name))}</div>
                  <div class="sa-p-price">${ctx.escapeHtml(str(p.price))}</div>
                  <p>${ctx.escapeHtml(str(p.detail))}</p>
                  <a href="#cta" class="sa-p-btn">Get Started</a>
                </div>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const faqSec = ctx.isSectionEnabled('faq') && faqs.length
      ? `<section ${secAttr(ctx, 'faq', 'sa-sec sa-surface')}>
          <div class="sa-wrap sa-faq-wrap">
            <h2 class="sa-rev">Frequently asked questions</h2>
            <div class="sa-faqs">
              ${faqs.map((f) => `
                <details class="sa-faq sa-rev">
                  <summary><span>${ctx.escapeHtml(str(f.q))}</span><span class="sa-plus">+</span></summary>
                  <div class="wc-faq-body sa-faq-a">${ctx.escapeHtml(str(f.a))}</div>
                </details>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const cta = ctx.isSectionEnabled('cta')
      ? `<footer ${secAttr(ctx, 'cta', 'sa-footer')}>
          <div class="sa-wrap sa-cta-box sa-rev">
            <h2>${ctx.escapeHtml(str(ctx.data.cta_heading))}</h2>
            <form class="sa-waitlist" id="sa-waitlist">
              <input type="email" required placeholder="Work email address" aria-label="Work email" />
              <button type="submit">Join Waitlist</button>
            </form>
            <p id="sa-wait-msg" class="sa-wait-msg" role="status"></p>
          </div>
          <div class="sa-wrap sa-foot-meta">
            <span><strong>${brand}</strong></span>
            <span>${ctx.escapeHtml(str(ctx.data.contact_email))}</span>
          </div>
        </footer>`
      : '';

    return `${hero}${featSec}${priceSec}${faqSec}${cta}`;
  },
  css: `
.sa-hero { padding: 1.25rem 1.5rem var(--wc-space); }
.sa-nav { max-width: 1180px; margin: 0 auto 3.5rem; display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; }
.sa-brand { font-weight: 700; font-size: 1.05rem; text-decoration: none; letter-spacing: -0.02em; }
.sa-links { display: flex; gap: 1.75rem; font-size: 0.9rem; color: var(--wc-muted); }
.sa-links a { text-decoration: none; transition: color .2s; }
.sa-links a:hover { color: var(--wc-primary); }
.sa-nav-cta { padding: 0.55rem 1.1rem; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); font-size: 0.84rem; font-weight: 600; text-decoration: none; }
.sa-split { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.1fr; gap: 3rem; align-items: center; }
.sa-copy h1 { font-size: clamp(2.2rem, 4.4vw, 3.6rem); font-weight: 700; letter-spacing: -0.03em; }
.sa-copy p { margin-top: 1.15rem; font-size: 1.05rem; color: var(--wc-muted); line-height: 1.7; max-width: 50ch; }
.sa-actions { margin-top: 1.9rem; display: flex; gap: 0.85rem; flex-wrap: wrap; }
.sa-btn-p { padding: 0.82rem 1.5rem; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; text-decoration: none; font-weight: 600; font-size: 0.92rem; transition: transform .2s ease; }
.sa-btn-p:hover { transform: translateY(-2px); }
.sa-btn-s { padding: 0.82rem 1.5rem; border-radius: var(--wc-radius); border: 1px solid rgba(15,23,42,0.16); color: var(--wc-primary); text-decoration: none; font-weight: 500; font-size: 0.92rem; }
.sa-media { position: relative; border-radius: var(--wc-radius); overflow: hidden; border: 1px solid rgba(15,23,42,0.1); aspect-ratio: 16/10; background: linear-gradient(135deg, #f1f5f9 0%, #e0e7ff 55%, #f8fafc 100%); }
.sa-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity .65s ease, transform .8s cubic-bezier(0.16,1,0.3,1); }
.sa-media:hover img { transform: scale(1.03); }
.sa-sec { padding: var(--wc-space) 1.5rem; }
.sa-surface { background: var(--wc-surface); border-top: 1px solid rgba(15,23,42,0.06); border-bottom: 1px solid rgba(15,23,42,0.06); }
.sa-wrap { max-width: 1180px; margin: 0 auto; }
.sa-sec-head { max-width: 600px; margin-bottom: 2.5rem; }
.sa-sec-head h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 700; letter-spacing: -0.02em; }
.sa-sec-head p { margin-top: 0.6rem; color: var(--wc-muted); font-size: 0.98rem; }
.sa-f-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.sa-f-card { padding: 1.75rem; border: 1px solid rgba(15,23,42,0.09); border-radius: var(--wc-radius); background: var(--wc-bg); transition: transform .25s ease, border-color .25s ease; }
.sa-f-card:hover { transform: translateY(-3px); border-color: var(--wc-secondary); }
.sa-idx { font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--wc-secondary); font-weight: 600; }
.sa-f-card h3 { margin-top: 0.7rem; font-size: 1.15rem; font-weight: 600; }
.sa-f-card p { margin-top: 0.45rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; }
.sa-p-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.sa-p-card { padding: 2rem; border-radius: var(--wc-radius); border: 1px solid rgba(15,23,42,0.1); background: var(--wc-surface); display: flex; flex-direction: column; }
.sa-p-card.is-featured { border-color: var(--wc-secondary); border-width: 1.5px; }
.sa-p-name { font-size: 0.88rem; font-weight: 600; color: var(--wc-muted); }
.sa-p-price { margin-top: 0.6rem; font-size: 2rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.sa-p-card p { margin-top: 0.85rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.sa-p-btn { margin-top: 1.75rem; display: block; text-align: center; padding: 0.7rem 1rem; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); text-decoration: none; font-weight: 600; font-size: 0.88rem; }
.sa-faq-wrap { max-width: 780px; margin: 0 auto; }
.sa-faq-wrap h2 { text-align: center; font-size: clamp(1.6rem, 2.8vw, 2.1rem); margin-bottom: 2rem; }
.sa-faq { border-bottom: 1px solid rgba(15,23,42,0.1); padding: 1.15rem 0; }
.sa-faq summary { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 0.98rem; gap: 1rem; }
.sa-plus { color: var(--wc-secondary); font-size: 1.3rem; transition: transform .25s ease; }
.sa-faq[open] .sa-plus { transform: rotate(45deg); }
.sa-faq-a { padding-top: 0.65rem; color: var(--wc-muted); font-size: 0.92rem; line-height: 1.65; }
.sa-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem 2.25rem; }
.sa-cta-box { text-align: center; max-width: 620px; margin: 0 auto 3.5rem; }
.sa-cta-box h2 { font-size: clamp(1.8rem, 3.2vw, 2.5rem); font-weight: 700; }
.sa-waitlist { margin-top: 1.5rem; display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; }
.sa-waitlist input { flex: 1; min-width: 220px; padding: 0.78rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.08); color: #fff; font-size: 0.92rem; }
.sa-waitlist input::placeholder { color: rgba(255,255,255,0.65); }
.sa-waitlist button { padding: 0.78rem 1.5rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.sa-wait-msg { margin-top: 0.75rem; font-size: 0.85rem; opacity: 0.88; min-height: 1.2em; }
.sa-foot-meta { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.14); font-size: 0.84rem; opacity: 0.78; }
.sa-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .65s cubic-bezier(0.16,1,0.3,1), transform .65s cubic-bezier(0.16,1,0.3,1); }
.sa-rev.vis, .sa-rev.is-visible, .sa-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .sa-split, .sa-f-grid, .sa-p-grid { grid-template-columns: 1fr; }
  .sa-links { display: none; }
}
`,
  js: `/* Form submission handled by global WebCraft form runtime (Forms & Bookings settings) */`,
};
