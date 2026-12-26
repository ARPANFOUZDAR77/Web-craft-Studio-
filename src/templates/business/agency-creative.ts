import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const agencyCreativeTemplate: WebsiteTemplate = {
  manifest: {
    id: 'agency-creative-001',
    name: 'Creative Agency',
    category: 'business',
    description: 'A sharp, typography-led creative studio website featuring capabilities index, selected case studies, team directory, and brief CTA.',
    version: '1.0.0',
    addedAt: '2026-10-14',
    style: 'editorial',
    layout: 'magazine',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#f6f5f2', surface: '#e9e6df', primary: '#141413', accent: '#c2410c', text: '#141413' },
    fields: [
      { name: 'studio_name', label: 'Agency Name', type: 'text', required: true, default: 'Marrow & Co.', section: 'hero' },
      { name: 'statement', label: 'Hero Statement', type: 'textarea', required: true, default: 'Brand identity, editorial websites, and product systems for ambitious teams.', section: 'hero' },
      { name: 'city', label: 'Location', type: 'text', default: 'London · Amsterdam', section: 'hero' },
      { name: 'capabilities', label: 'Capabilities', type: 'repeatable', section: 'capabilities', itemLabel: 'Capability', default: [
        { name: 'Brand Strategy', detail: 'Positioning, verbal identity, and visual architecture.' },
        { name: 'Web Design & Code', detail: 'Accessible marketing sites, design systems, and static builds.' },
        { name: 'Art Direction', detail: 'Campaign photography, print systems, and packaging.' },
      ], itemFields: [
        { name: 'name', label: 'Capability', type: 'text', required: true },
        { name: 'detail', label: 'Description', type: 'text' },
      ] },
      { name: 'cases', label: 'Case Studies', type: 'repeatable', section: 'work', itemLabel: 'Case Study', default: [
        { client: 'Alder Roasters', sector: 'Hospitality', result: 'Rebrand & packaging system launched across 14 European cafes.' },
        { client: 'Kinetix Audio', sector: 'Hardware', result: 'Product launch site driving 18,000 waitlist signups in 3 weeks.' },
      ], itemFields: [
        { name: 'client', label: 'Client', type: 'text', required: true },
        { name: 'sector', label: 'Sector', type: 'text' },
        { name: 'result', label: 'Outcome', type: 'textarea' },
      ] },
      { name: 'email', label: 'New Business Email', type: 'email', required: true, default: 'newbiz@marrow.example', section: 'contact' },
    ],
    sections: [
      { id: 'hero', label: 'Manifesto Hero', defaultEnabled: true },
      { id: 'capabilities', label: 'Capabilities', defaultEnabled: true },
      { id: 'work', label: 'Selected Work', defaultEnabled: true },
      { id: 'contact', label: 'Start a Project', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'case-studies', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#141413',
      secondaryColor: '#c2410c',
      backgroundColor: '#f6f5f2',
      surfaceColor: '#ebe8e1',
      textColor: '#141413',
      mutedTextColor: '#5c5852',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 0,
      sectionSpacing: 'relaxed',
    },
  },
  renderHtml: (ctx) => {
    const name = str(ctx.data.studio_name, 'Studio');
    const caps = list(ctx.data.capabilities);
    const cases = list(ctx.data.cases);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'ag-hero wc-three-host')} data-wc-three-host>
        <div class="ag-wrap">
          <div class="ag-top">
            <span class="ag-brand">${ctx.escapeHtml(name)}</span>
            <span class="ag-city">${ctx.escapeHtml(str(ctx.data.city))}</span>
          </div>
          <div class="ag-hero-grid">
            <div>
              <h1>${ctx.escapeHtml(str(ctx.data.statement))}</h1>
              <a href="#contact" class="ag-link">Start a conversation &rarr;</a>
            </div>
            <div class="ag-sculpture-stage" aria-hidden="true">
              <div class="wc-three-mount wc-three-interactive" data-wc-three="kinetic-sculpture" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('capabilities') && caps.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'capabilities', 'ag-sec ag-surface')}>
        <div class="ag-wrap">
          <h2 class="ag-label">Capabilities</h2>
          <div class="ag-cap-list">
            ${caps.map((c, idx) => `<div class="ag-cap-row"><span>0${idx + 1}</span><h3>${ctx.escapeHtml(c.name)}</h3><p>${ctx.escapeHtml(c.detail)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('work') && cases.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'work', 'ag-sec')}>
        <div class="ag-wrap">
          <h2 class="ag-label">Selected Work</h2>
          <div class="ag-cases">
            ${cases.map((c) => `<article class="ag-case">
              <div class="ag-sector">${ctx.escapeHtml(c.sector)}</div>
              <h3>${ctx.escapeHtml(c.client)}</h3>
              <p>${ctx.escapeHtml(c.result)}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'ag-footer')}>
        <div class="ag-wrap">
          <p class="ag-foot-kicker">Have a project in mind?</p>
          <a class="ag-mail" href="mailto:${ctx.escapeAttr(ctx.data.email)}">${ctx.escapeHtml(str(ctx.data.email))}</a>
          <p class="ag-copy">${ctx.escapeHtml(name)} · ${ctx.escapeHtml(str(ctx.data.city))}</p>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.ag-wrap { max-width: 1180px; margin: 0 auto; padding: 0 2rem; }
.ag-hero { padding: 2rem 0 var(--wc-space); }
.ag-top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 2.5rem; border-bottom: 1px solid var(--wc-text); margin-bottom: 3rem; }
.ag-brand { font-weight: 700; font-size: 1.05rem; letter-spacing: -0.01em; }
.ag-city { color: var(--wc-muted); font-size: 0.9rem; }
.ag-hero-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; }
.ag-sculpture-stage { position: relative; width: 100%; height: clamp(260px, 34vw, 380px); background: radial-gradient(circle at 50% 45%, rgba(255,255,255,0.55) 0%, rgba(233,230,223,0.45) 75%); border: 1px solid rgba(20,20,19,0.1); overflow: hidden; }
.ag-hero h1 { font-size: clamp(2.2rem, 4.8vw, 4.1rem); font-weight: 400; line-height: 1.08; max-width: 19ch; margin-bottom: 2.25rem; }
.ag-link { display: inline-block; color: var(--wc-secondary); font-weight: 600; font-size: 1.05rem; text-decoration: none; border-bottom: 2px solid var(--wc-secondary); padding-bottom: 4px; transition: transform 0.2s ease; }
.ag-link:hover { transform: translateX(4px); }
.ag-sec { padding: var(--wc-space) 0; }
.ag-surface { background: var(--wc-surface); }
.ag-label { font-family: var(--wc-font-body); font-size: 0.85rem; color: var(--wc-muted); font-weight: 600; margin-bottom: 2rem; }
.ag-cap-row { display: grid; grid-template-columns: 60px 1fr 1.2fr; gap: 1.5rem; align-items: baseline; padding: 1.75rem 0; border-top: 1px solid rgba(20,20,19,0.18); transition: transform 0.25s ease; }
.ag-cap-row:hover { transform: translateX(6px); }
.ag-cap-row span { font-family: "IBM Plex Mono", monospace; font-size: 0.85rem; color: var(--wc-secondary); }
.ag-cap-row h3 { font-size: 1.65rem; font-weight: 400; }
.ag-cap-row p { color: var(--wc-muted); }
.ag-cases { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }
.ag-case { border-top: 2px solid var(--wc-text); padding-top: 1.5rem; transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), border-color 0.25s ease; }
.ag-case:hover { transform: translateY(-4px); border-top-color: var(--wc-secondary); }
.ag-sector { font-size: 0.82rem; color: var(--wc-secondary); font-weight: 600; margin-bottom: 0.6rem; }
.ag-case h3 { font-size: 2rem; font-weight: 400; margin-bottom: 0.75rem; }
.ag-case p { color: var(--wc-muted); font-size: 1rem; }
.ag-footer { background: var(--wc-primary); color: #fff; padding: var(--wc-space) 0 3rem; }
.ag-foot-kicker { color: rgba(255,255,255,0.68); margin-bottom: 0.75rem; }
.ag-mail { font-family: var(--wc-font-heading); font-size: clamp(1.6rem, 4vw, 3.2rem); color: #fff; text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.35); }
.ag-copy { margin-top: 4rem; font-size: 0.85rem; color: rgba(255,255,255,0.55); }
@media (max-width: 820px) { .ag-hero-grid { grid-template-columns: 1fr; } .ag-sculpture-stage { height: 240px; } }
@media (max-width: 740px) { .ag-cap-row, .ag-cases { grid-template-columns: 1fr; } }
`,
  js: `/* Creative agency */`,
};
