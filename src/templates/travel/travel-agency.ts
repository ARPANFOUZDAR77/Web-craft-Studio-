import { WebsiteTemplate } from '../../types';
import { list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const travelAgencyTemplate: WebsiteTemplate = {
  manifest: {
    id: 'travel-agency-001',
    name: 'Travel & Tour Showcase',
    category: 'travel',
    description: 'A scenic travel agency and tour package website featuring a coastal hero photograph, curated itineraries, pricing, and inquiry contact.',
    version: '1.0.0',
    addedAt: '2026-10-28',
    style: 'editorial',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.travelCoast,
    thumbnailPalette: { bg: '#f8fafb', surface: '#eaf2f4', primary: '#0e5a6d', accent: '#c97b36', text: '#13242b' },
    fields: [
      { name: 'agency_name', label: 'Agency Name', type: 'text', required: true, default: 'Wayfarer Trails', section: 'hero' },
      { name: 'headline', label: 'Headline', type: 'text', required: true, default: 'Slow coastal journeys crafted by local guides.', section: 'hero' },
      { name: 'hero_photo', label: 'Destination Photo', type: 'image', default: LOCAL_ASSETS.travelCoast, section: 'hero' },
      { name: 'packages', label: 'Tour Packages', type: 'repeatable', section: 'packages', itemLabel: 'Package', default: [
        { title: 'Madeira Cliffside Walk', duration: '6 Days · Small Group', price: '$1,450', highlight: 'Terraced hiking trails, family-run guesthouses, and coastal boat transfers.' },
        { title: 'Northern Fjord Retreat', duration: '5 Days · Private', price: '$1,890', highlight: 'Mountain cabins, guided photography dawns, and local seafood tastings.' },
        { title: 'Provence Garden Circuit', duration: '4 Days · Cultural', price: '$1,120', highlight: 'Historic stone villages, open-air markets, and countryside estates.' },
      ], itemFields: [
        { name: 'title', label: 'Destination', type: 'text', required: true },
        { name: 'duration', label: 'Duration / Style', type: 'text' },
        { name: 'price', label: 'Price per Person', type: 'text' },
        { name: 'highlight', label: 'Itinerary Summary', type: 'textarea' },
      ] },
      { name: 'email', label: 'Booking Email', type: 'email', required: true, default: 'trips@wayfarertrails.example', section: 'contact' },
      { name: 'phone', label: 'Phone / WhatsApp', type: 'text', default: '(555) 419-7720', section: 'contact' },
    ],
    sections: [
      { id: 'hero', label: 'Destination Hero', defaultEnabled: true },
      { id: 'packages', label: 'Tour Packages', defaultEnabled: true },
      { id: 'contact', label: 'Plan Your Trip', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'package-pricing', 'gallery', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#0e5a6d',
      secondaryColor: '#c97b36',
      backgroundColor: '#f8fafb',
      surfaceColor: '#eaf2f4',
      textColor: '#13242b',
      mutedTextColor: '#4a6069',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.travelCoast],
  renderHtml: (ctx) => {
    const agency = str(ctx.data.agency_name, 'Travel Agency');
    const heroImg = ctx.resolveImage(ctx.data.hero_photo, LOCAL_ASSETS.travelCoast);
    const packages = list(ctx.data.packages);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'tr-hero wc-three-host')} data-wc-three-host>
        ${heroImg ? `<img class="tr-bg" src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(agency)}" />` : ''}
        <div class="tr-scrim"></div>
        <div class="tr-wrap tr-hero-grid">
          <div class="tr-hero-in">
            <p class="tr-brand">${ctx.escapeHtml(agency)}</p>
            <h1>${ctx.escapeHtml(str(ctx.data.headline))}</h1>
            <a href="#packages" class="tr-btn">View Itineraries</a>
          </div>
          <div class="tr-globe-wrap" aria-hidden="true">
            <div class="wc-three-mount wc-three-interactive" data-wc-three="globe-routes" aria-hidden="true"></div>
          </div>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('packages') && packages.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'packages', 'tr-sec')}>
        <div class="tr-wrap">
          <h2>Featured Journeys</h2>
          <div class="tr-grid">
            ${packages.map((p) => `<article class="tr-card">
              <div class="tr-top"><span>${ctx.escapeHtml(p.duration)}</span><strong>${ctx.escapeHtml(p.price)}</strong></div>
              <h3>${ctx.escapeHtml(p.title)}</h3>
              <p>${ctx.escapeHtml(p.highlight)}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'tr-sec tr-surface')}>
        <div class="tr-wrap tr-foot">
          <div><h2>Plan a Custom Route</h2><p>Reach out to design dates, group size, and accommodations.</p></div>
          <div class="tr-info"><a href="mailto:${ctx.escapeAttr(ctx.data.email)}">${ctx.escapeHtml(str(ctx.data.email))}</a><span>${ctx.escapeHtml(str(ctx.data.phone))}</span></div>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.tr-wrap { max-width: 1120px; margin: 0 auto; padding: 0 1.5rem; }
.tr-hero { position: relative; min-height: 76vh; display: flex; align-items: flex-end; overflow: hidden; }
.tr-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.tr-scrim { position: absolute; inset: 0; background: linear-gradient(105deg, rgba(12,28,34,0.88) 0%, rgba(19,36,43,0.52) 55%, rgba(12,28,34,0.68) 100%); }
.tr-hero-grid { position: relative; z-index: 2; width: 100%; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 2rem; align-items: center; padding: 4.5rem 1.5rem 3.5rem; }
.tr-hero-in { width: 100%; color: #fff; }
.tr-globe-wrap { position: relative; width: 100%; height: clamp(280px, 38vw, 420px); }
.tr-brand { font-size: 0.9rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 1rem; color: #f6d5a8; }
.tr-hero h1 { font-size: clamp(2.2rem, 5vw, 3.9rem); font-weight: 400; max-width: 18ch; margin-bottom: 1.75rem; color: #fff; }
.tr-btn { display: inline-block; background: var(--wc-secondary); color: #fff; padding: 0.85rem 1.8rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; transition: transform 0.2s ease, opacity 0.2s ease; }
.tr-btn:hover { transform: translateY(-2px); opacity: 0.92; }
.tr-sec { padding: var(--wc-space) 0; }
.tr-surface { background: var(--wc-surface); }
.tr-sec h2 { font-size: 2rem; font-weight: 400; margin-bottom: 2rem; }
.tr-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.tr-card { background: var(--wc-surface); padding: 1.75rem; border-radius: var(--wc-radius); border: 1px solid rgba(14,90,109,0.1); transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), border-color 0.25s ease; }
.tr-card:hover { transform: translateY(-5px); border-color: var(--wc-secondary); }
.tr-top { display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--wc-muted); margin-bottom: 0.75rem; }
.tr-top strong { color: var(--wc-primary); font-family: "IBM Plex Mono", monospace; }
.tr-card h3 { font-size: 1.4rem; font-weight: 400; margin-bottom: 0.65rem; }
.tr-card p { font-size: 0.94rem; color: var(--wc-muted); }
.tr-foot { display: flex; justify-content: space-between; align-items: center; gap: 2rem; flex-wrap: wrap; }
.tr-info { display: grid; gap: 0.4rem; text-align: right; }
.tr-info a { font-size: 1.15rem; font-weight: 600; color: var(--wc-primary); text-decoration: none; }
@media (max-width: 820px) { .tr-hero-grid { grid-template-columns: 1fr; padding-top: 3rem; } .tr-globe-wrap { height: 240px; } .tr-grid { grid-template-columns: 1fr; } .tr-info { text-align: left; } }
`,
  js: `/* Travel agency */`,
};
