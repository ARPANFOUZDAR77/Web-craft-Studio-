import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const architectureFirmTemplate: WebsiteTemplate = {
  manifest: {
    id: 'architecture-firm-001',
    name: 'Architecture & Interiors',
    category: 'business',
    description: 'Editorial architectural practice site with full-bleed project hero, selected residences portfolio, process phases, and consultation footer.',
    style: 'minimal',
    layout: 'single-page',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'gallery', 'contact-form', '3d-webgl'],
    threejs: true,
    thumbnailImage: LOCAL_ASSETS.modernArchitecture,
    thumbnailPalette: {
      bg: '#F4F4F1',
      surface: '#EAEAE5',
      primary: '#191B19',
      accent: '#8D6E4C',
      text: '#191B19',
    },
    defaultTheme: {
      primaryColor: '#191B19',
      secondaryColor: '#8D6E4C',
      backgroundColor: '#F4F4F1',
      surfaceColor: '#EAEAE5',
      textColor: '#191B19',
      mutedTextColor: '#5B5E5A',
      buttonTextColor: '#F4F4F1',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 2,
      sectionSpacing: 'relaxed',
    },
    sections: [
      { id: 'hero', label: 'Architectural Hero', defaultEnabled: true },
      { id: 'works', label: 'Selected Works', defaultEnabled: true },
      { id: 'process', label: 'Practice & Process', optional: true, defaultEnabled: true },
      { id: 'contact', label: 'Consultations & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'firm_name', label: 'Studio Name', type: 'text', required: true, section: 'hero', default: 'Kora Architects' },
      { name: 'headline', label: 'Hero Headline', type: 'text', required: true, section: 'hero', default: 'Quiet structures shaped by daylight and stone.' },
      { name: 'hero_image', label: 'Featured Architecture Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.modernArchitecture },
      {
        name: 'projects',
        label: 'Selected Projects',
        type: 'repeatable',
        section: 'works',
        itemLabel: 'Project',
        itemFields: [
          { name: 'name', label: 'Project Name', type: 'text', default: 'Courtyard Residence' },
          { name: 'meta', label: 'Location & Year', type: 'text', default: 'Alibaug · 2026' },
          { name: 'summary', label: 'Brief', type: 'textarea', default: 'Board-formed concrete pavilion organized around a rainwater reflecting court.' },
        ],
        default: [
          { name: 'Cedar & Glass Residence', meta: 'Alibaug · 2026', summary: 'Single-family home with cantilevered concrete eaves framing a tranquil garden court.' },
          { name: 'Monsoon Reading Library', meta: 'Pune · 2025', summary: 'Public civic reading room engineered for cross-ventilation and glare-free north daylight.' },
          { name: 'Limestone Courtyard Villa', meta: 'Udaipur · 2025', summary: 'Twelve-suite hospitality retreat crafted with local artisans and lime-plaster interiors.' },
        ],
      },
      { name: 'process_intro', label: 'Studio Philosophy', type: 'textarea', section: 'process', default: 'Every commission begins by walking the land across three times of day. We design durable buildings anchored in local climate, honest materials, and generous proportions.' },
      { name: 'email', label: 'Studio Email', type: 'email', section: 'contact', default: 'studio@koraarchitects.example' },
      { name: 'location', label: 'Studio Address', type: 'text', section: 'contact', default: 'Mumbai · Bengaluru · Available internationally' },
    ],
  },
  assets: [LOCAL_ASSETS.modernArchitecture, LOCAL_ASSETS.boutiqueResort],
  renderHtml: (ctx) => {
    const firm = ctx.escapeHtml(str(ctx.data.firm_name, 'Kora Architects'));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.modernArchitecture));
    const projects = list(ctx.data.projects);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'ar-hero')}>
          <img class="ar-bg" src="${heroImg}" alt="${firm} featured residence" />
          <div class="ar-scrim"></div>
          <nav class="ar-nav">
            <a class="ar-brand" href="#hero">${firm}</a>
            <div class="ar-links">
              <a href="#works">Works</a>
              <a href="#process">Process</a>
              <a href="#contact">Inquire</a>
            </div>
          </nav>
          <div class="ar-hero-copy ar-rev">
            <h1>${headline}</h1>
            <a href="#works" class="ar-cta">View Selected Works &rarr;</a>
          </div>
        </header>`
      : '';

    const works = ctx.isSectionEnabled('works') && projects.length
      ? `<section ${secAttr(ctx, 'works', 'ar-sec')}>
          <div class="ar-wrap">
            <div class="ar-sec-head ar-rev">
              <h2>Selected Works</h2>
              <span data-count-to="42" data-count-suffix=" Built Projects">42 Built Projects</span>
            </div>
            <div class="ar-grid">
              ${projects.map((p, idx) => `
                <article class="ar-card ar-rev" style="transition-delay:${idx * 0.08}s">
                  <div class="ar-idx">0${idx + 1}</div>
                  <h3>${ctx.escapeHtml(str(p.name))}</h3>
                  <div class="ar-meta">${ctx.escapeHtml(str(p.meta))}</div>
                  <p>${ctx.escapeHtml(str(p.summary))}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const process = ctx.isSectionEnabled('process')
      ? `<section ${secAttr(ctx, 'process', 'ar-sec ar-surface')}>
          <div class="ar-wrap ar-proc-grid">
            <div class="ar-rev">
              <h2>Practice &amp; Approach</h2>
              <p class="ar-lead">${ctx.escapeHtml(str(ctx.data.process_intro))}</p>
            </div>
            <div class="ar-steps ar-rev" style="transition-delay:.1s">
              <div><strong>01. Site &amp; Climate Study</strong><span>Sun paths, prevailing winds, and soil assessment.</span></div>
              <div><strong>02. Spatial Concept</strong><span>Physical massing models and daylight simulations.</span></div>
              <div><strong>03. Detail &amp; Construction</strong><span>Custom joinery drawings and regular site supervision.</span></div>
            </div>
          </div>
          <div class="ar-wrap ar-model-wrap ar-rev" style="transition-delay:.16s">
            <div class="ar-model-head">
              <span>Interactive Spatial Concept Model</span>
              <span>Move cursor to inspect</span>
            </div>
            <div class="ar-model-stage wc-three-host" data-wc-three-host>
              <div class="wc-three-mount wc-three-interactive" data-wc-three="pavilion-model" aria-hidden="true"></div>
            </div>
          </div>
        </section>`
      : '';

    const contact = ctx.isSectionEnabled('contact')
      ? `<footer ${secAttr(ctx, 'contact', 'ar-footer')}>
          <div class="ar-wrap ar-foot">
            <div>
              <h2>Start a conversation</h2>
              <p>${ctx.escapeHtml(str(ctx.data.location))}</p>
            </div>
            <a href="mailto:${ctx.escapeAttr(str(ctx.data.email))}" class="ar-mail">${ctx.escapeHtml(str(ctx.data.email))}</a>
          </div>
        </footer>`
      : '';

    return `${hero}${works}${process}${contact}`;
  },
  css: `
.ar-hero { position: relative; min-height: min(88vh, 740px); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; color: #fff; }
.ar-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ar-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(16,18,16,0.5) 0%, rgba(16,18,16,0.18) 50%, rgba(16,18,16,0.8) 100%); }
.ar-nav { position: relative; z-index: 2; max-width: 1200px; width: 100%; margin: 0 auto; padding: 1.5rem; display: flex; justify-content: space-between; align-items: center; }
.ar-brand { font-weight: 700; font-size: 1.05rem; letter-spacing: 0.04em; text-decoration: none; color: #fff; }
.ar-links { display: flex; gap: 1.75rem; font-size: 0.88rem; }
.ar-links a { text-decoration: none; color: rgba(255,255,255,0.88); }
.ar-hero-copy { position: relative; z-index: 2; max-width: 1200px; width: 100%; margin: 0 auto; padding: 3rem 1.5rem 4rem; }
.ar-hero h1 { font-size: clamp(2.3rem, 5vw, 4rem); font-weight: 600; max-width: 18ch; letter-spacing: -0.025em; }
.ar-cta { display: inline-block; margin-top: 1.75rem; padding: 0.8rem 1.5rem; border: 1px solid rgba(255,255,255,0.65); color: #fff; text-decoration: none; font-size: 0.9rem; font-weight: 500; transition: background-color .2s, color .2s; }
.ar-cta:hover { background: #fff; color: #191B19; }
.ar-sec { padding: var(--wc-space) 1.5rem; }
.ar-surface { background: var(--wc-surface); }
.ar-wrap { max-width: 1200px; margin: 0 auto; }
.ar-sec-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 1rem; border-bottom: 1px solid rgba(25,27,25,0.18); margin-bottom: 2.5rem; }
.ar-sec-head h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 600; letter-spacing: -0.02em; }
.ar-sec-head span { font-family: "IBM Plex Mono", monospace; font-size: 0.82rem; color: var(--wc-secondary); }
.ar-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.ar-card { padding: 1.75rem 0; border-bottom: 1px solid rgba(25,27,25,0.14); transition: transform .25s ease; }
.ar-card:hover { transform: translateY(-4px); }
.ar-idx { font-family: "IBM Plex Mono", monospace; font-size: 0.8rem; color: var(--wc-secondary); }
.ar-card h3 { margin-top: 0.7rem; font-size: 1.25rem; font-weight: 600; }
.ar-meta { margin-top: 0.3rem; font-size: 0.82rem; color: var(--wc-muted); }
.ar-card p { margin-top: 0.85rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; }
.ar-proc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.ar-proc-grid h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 600; }
.ar-lead { margin-top: 1rem; font-size: 1.02rem; color: var(--wc-muted); line-height: 1.75; }
.ar-steps { display: flex; flex-direction: column; gap: 1.25rem; }
.ar-steps div { padding-bottom: 1.25rem; border-bottom: 1px solid rgba(25,27,25,0.12); display: flex; flex-direction: column; gap: 0.3rem; }
.ar-steps strong { font-size: 0.98rem; }
.ar-steps span { font-size: 0.88rem; color: var(--wc-muted); }
.ar-model-wrap { margin-top: 3rem; }
.ar-model-head { display: flex; justify-content: space-between; align-items: baseline; font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--wc-muted); padding-bottom: 0.65rem; border-bottom: 1px solid rgba(25,27,25,0.14); }
.ar-model-stage { position: relative; width: 100%; height: clamp(280px, 38vw, 420px); background: radial-gradient(circle at 50% 40%, #f4f4f1 0%, #e5e4dc 100%); border-bottom: 1px solid rgba(25,27,25,0.14); overflow: hidden; }
.ar-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: 4rem 1.5rem; }
.ar-foot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem; }
.ar-footer h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 600; }
.ar-footer p { margin-top: 0.45rem; opacity: 0.75; }
.ar-mail { font-family: "IBM Plex Mono", monospace; font-size: 1rem; color: #fff; text-decoration: none; border-bottom: 1px solid var(--wc-secondary); padding-bottom: 4px; }
.ar-rev { opacity: 0; transform: translate3d(0, 22px, 0); transition: opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1); }
.ar-rev.vis, .ar-rev.is-visible, .ar-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .ar-grid, .ar-proc-grid { grid-template-columns: 1fr; }
  .ar-links { display: none; }
}
`,
  js: ``,
};
