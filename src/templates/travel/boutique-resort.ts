import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const boutiqueResortTemplate: WebsiteTemplate = {
  manifest: {
    id: 'boutique-resort-001',
    name: 'Boutique Stay & Resort',
    category: 'travel',
    description: 'Sunlit hospitality and villa showcase featuring architectural courtyard hero, suites overview, dining & wellness highlights, and inquiry form.',
    style: 'warm',
    layout: 'single-page',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'gallery', 'contact-form'],
    thumbnailImage: LOCAL_ASSETS.boutiqueResort,
    thumbnailPalette: {
      bg: '#FAF8F4',
      surface: '#F1ECE2',
      primary: '#2B3A2E',
      accent: '#B07D4F',
      text: '#232723',
    },
    defaultTheme: {
      primaryColor: '#2B3A2E',
      secondaryColor: '#B07D4F',
      backgroundColor: '#FAF8F4',
      surfaceColor: '#F1ECE2',
      textColor: '#232723',
      mutedTextColor: '#66635B',
      buttonTextColor: '#FAF8F4',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 4,
      sectionSpacing: 'relaxed',
    },
    sections: [
      { id: 'hero', label: 'Resort Courtyard Hero', defaultEnabled: true },
      { id: 'story', label: 'Sanctuary Philosophy', optional: true, defaultEnabled: true },
      { id: 'suites', label: 'Suites & Villas', defaultEnabled: true },
      { id: 'gallery', label: 'Experiences Gallery', optional: true, defaultEnabled: true },
      { id: 'inquiry', label: 'Reservation Inquiry', defaultEnabled: true },
    ],
    fields: [
      { name: 'property_name', label: 'Property Name', type: 'text', required: true, section: 'hero', default: 'Villa Solis Courtyard' },
      { name: 'location', label: 'Location', type: 'text', section: 'hero', default: 'Udaipur · Rajasthan' },
      { name: 'headline', label: 'Hero Headline', type: 'text', required: true, section: 'hero', default: 'Still water, warm limestone, unhurried days.' },
      { name: 'hero_image', label: 'Courtyard Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.boutiqueResort },
      { name: 'story_title', label: 'Philosophy Heading', type: 'text', section: 'story', default: 'Twelve private suites wrapped around one reflecting pool.' },
      { name: 'story_text', label: 'Philosophy Text', type: 'textarea', section: 'story', default: 'Restored using hand-dressed limestone, olive canopies, and woven cotton linens, Villa Solis offers a quiet refuge where mornings begin by the pool and dinners unfold beneath lantern light.' },
      {
        name: 'suites',
        label: 'Suites & Villas',
        type: 'repeatable',
        section: 'suites',
        itemLabel: 'Suite',
        itemFields: [
          { name: 'name', label: 'Suite Name', type: 'text', default: 'Courtyard Suite' },
          { name: 'meta', label: 'Size & Rate', type: 'text', default: '68 sq m · From $260 / night' },
          { name: 'desc', label: 'Description', type: 'textarea', default: 'Private shaded verandah with soaking tub.' },
        ],
        default: [
          { name: 'Limestone Arch Suite', meta: '68 sq m · From $260 / night', desc: 'Ground-level terrace opening directly onto the reflecting courtyard with sunken stone tub.' },
          { name: 'Olive Grove Pavilion', meta: '92 sq m · From $340 / night', desc: 'Freestanding suite framed by mature olive trees, outdoor shower, and private dining loggia.' },
          { name: 'Horizon Pool Villa', meta: '135 sq m · From $490 / night', desc: 'Two-bedroom residence with plunge pool, sunset roof lounge, and dedicated host service.' },
        ],
      },
      { name: 'gallery_1', label: 'Experience Photo 1', type: 'image', section: 'gallery', default: LOCAL_ASSETS.travelCoast },
      { name: 'gallery_2', label: 'Experience Photo 2', type: 'image', section: 'gallery', default: LOCAL_ASSETS.restaurantDish },
      { name: 'contact_phone', label: 'Reservations Phone', type: 'text', section: 'inquiry', default: '+91 294 555 0148' },
      { name: 'contact_email', label: 'Reservations Email', type: 'email', section: 'inquiry', default: 'stay@villasolis.example' },
    ],
  },
  assets: [LOCAL_ASSETS.boutiqueResort, LOCAL_ASSETS.travelCoast, LOCAL_ASSETS.restaurantDish],
  renderHtml: (ctx) => {
    const name = ctx.escapeHtml(str(ctx.data.property_name, 'Villa Solis Courtyard'));
    const loc = ctx.escapeHtml(str(ctx.data.location));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.boutiqueResort));
    const g1 = ctx.escapeAttr(ctx.resolveImage(ctx.data.gallery_1, LOCAL_ASSETS.travelCoast));
    const g2 = ctx.escapeAttr(ctx.resolveImage(ctx.data.gallery_2, LOCAL_ASSETS.restaurantDish));
    const suites = list(ctx.data.suites);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'bh-hero')}>
          <img class="bh-bg" src="${heroImg}" alt="${name}" />
          <div class="bh-scrim"></div>
          <nav class="bh-nav">
            <a class="bh-logo" href="#hero">${name}</a>
            <div class="bh-links">
              <a href="#story">Sanctuary</a>
              <a href="#suites">Suites</a>
              <a href="#gallery">Experiences</a>
              <a href="#inquiry">Reserve</a>
            </div>
          </nav>
          <div class="bh-hero-copy bh-rev">
            <p class="bh-loc">${loc}</p>
            <h1>${headline}</h1>
            <a href="#inquiry" class="bh-btn">Request a Stay</a>
          </div>
        </header>`
      : '';

    const story = ctx.isSectionEnabled('story')
      ? `<section ${secAttr(ctx, 'story', 'bh-sec')}>
          <div class="bh-narrow bh-rev">
            <h2>${ctx.escapeHtml(str(ctx.data.story_title))}</h2>
            <p>${ctx.escapeHtml(str(ctx.data.story_text))}</p>
          </div>
        </section>`
      : '';

    const suitesSec = ctx.isSectionEnabled('suites') && suites.length
      ? `<section ${secAttr(ctx, 'suites', 'bh-sec bh-surface')}>
          <div class="bh-wrap">
            <h2 class="bh-h2 bh-rev">Suites &amp; Villas</h2>
            <div class="bh-grid">
              ${suites.map((s, idx) => `
                <article class="bh-card bh-rev" style="transition-delay:${idx * 0.08}s">
                  <h3>${ctx.escapeHtml(str(s.name))}</h3>
                  <div class="bh-rate">${ctx.escapeHtml(str(s.meta))}</div>
                  <p>${ctx.escapeHtml(str(s.desc))}</p>
                  <a href="#inquiry">Inquire &rarr;</a>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const gallery = ctx.isSectionEnabled('gallery')
      ? `<section ${secAttr(ctx, 'gallery', 'bh-sec')}>
          <div class="bh-wrap">
            <h2 class="bh-h2 bh-rev">Dining &amp; Surroundings</h2>
            <div class="bh-gal bh-rev">
              <figure><img src="${g1}" alt="Coastal and landscape excursions" data-lightbox /><figcaption>Guided Excursions</figcaption></figure>
              <figure><img src="${g2}" alt="Seasonal courtyard dining" data-lightbox /><figcaption>Seasonal Courtyard Table</figcaption></figure>
            </div>
          </div>
        </section>`
      : '';

    const inquiry = ctx.isSectionEnabled('inquiry')
      ? `<footer ${secAttr(ctx, 'inquiry', 'bh-footer')}>
          <div class="bh-wrap bh-inq-grid">
            <div class="bh-rev">
              <h2>Reserve your stay</h2>
              <p>Share your preferred dates and our courtyard host will reply within one business day.</p>
              <p class="bh-contact">${ctx.escapeHtml(str(ctx.data.contact_phone))}<br/>${ctx.escapeHtml(str(ctx.data.contact_email))}</p>
            </div>
            <form class="bh-form bh-rev" id="bh-inq-form">
              <input type="text" required placeholder="Full name" aria-label="Full name" />
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <input type="text" placeholder="Preferred dates (e.g. Oct 12 – Oct 16)" aria-label="Preferred dates" />
              <button type="submit">Send Inquiry</button>
              <p id="bh-msg" class="bh-msg" role="status"></p>
            </form>
          </div>
          <div class="bh-wrap bh-foot-bar">
            <span>${name} · ${loc}</span>
          </div>
        </footer>`
      : '';

    return `${hero}${story}${suitesSec}${gallery}${inquiry}`;
  },
  css: `
@keyframes bhSlowZoom { from { transform: scale(1); } to { transform: scale(1.06); } }
.bh-hero { position: relative; min-height: min(86vh, 720px); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; color: #FAF8F4; }
.bh-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: bhSlowZoom 18s ease-in-out infinite alternate; }
.bh-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,25,21,0.52) 0%, rgba(20,25,21,0.22) 45%, rgba(20,25,21,0.78) 100%); }
.bh-nav { position: relative; z-index: 2; max-width: 1180px; width: 100%; margin: 0 auto; padding: 1.5rem; display: flex; justify-content: space-between; align-items: center; }
.bh-logo { font-family: var(--wc-font-heading); font-size: 1.25rem; text-decoration: none; color: #fff; }
.bh-links { display: flex; gap: 1.75rem; font-size: 0.9rem; }
.bh-links a { text-decoration: none; color: rgba(255,255,255,0.88); }
.bh-hero-copy { position: relative; z-index: 2; max-width: 1180px; width: 100%; margin: 0 auto; padding: 3rem 1.5rem 4rem; }
.bh-loc { font-size: 0.84rem; letter-spacing: 0.12em; text-transform: uppercase; color: #EED5BA; margin-bottom: 0.8rem; }
.bh-hero h1 { font-size: clamp(2.2rem, 4.8vw, 3.85rem); font-weight: 400; max-width: 18ch; }
.bh-btn { display: inline-block; margin-top: 1.75rem; padding: 0.85rem 1.7rem; background: var(--wc-secondary); color: #fff; text-decoration: none; border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 600; transition: transform .22s ease; }
.bh-btn:hover { transform: translateY(-2px); }
.bh-sec { padding: var(--wc-space) 1.5rem; }
.bh-surface { background: var(--wc-surface); }
.bh-narrow { max-width: 720px; margin: 0 auto; text-align: center; }
.bh-narrow h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 400; }
.bh-narrow p { margin-top: 1rem; color: var(--wc-muted); font-size: 1.03rem; line-height: 1.8; }
.bh-wrap { max-width: 1180px; margin: 0 auto; }
.bh-h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; margin-bottom: 2.25rem; }
.bh-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.75rem; }
.bh-card { padding: 2rem; background: var(--wc-bg); border: 1px solid rgba(43,58,46,0.12); border-radius: var(--wc-radius); display: flex; flex-direction: column; transition: transform .25s ease; }
.bh-card:hover { transform: translateY(-4px); }
.bh-card h3 { font-size: 1.35rem; font-weight: 400; }
.bh-rate { margin-top: 0.45rem; font-size: 0.82rem; color: var(--wc-secondary); font-weight: 600; }
.bh-card p { margin-top: 0.9rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.bh-card a { margin-top: 1.5rem; text-decoration: none; font-size: 0.86rem; font-weight: 600; color: var(--wc-primary); }
.bh-gal { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.bh-gal figure { margin: 0; }
.bh-gal img { width: 100%; aspect-ratio: 16/10; object-fit: cover; border-radius: var(--wc-radius); transition: transform .7s ease; }
.bh-gal figure:hover img { transform: scale(1.03); }
.bh-gal figcaption { margin-top: 0.65rem; font-size: 0.86rem; color: var(--wc-muted); }
.bh-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem 2.25rem; }
.bh-inq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.bh-inq-grid h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; }
.bh-inq-grid p { margin-top: 0.75rem; opacity: 0.82; line-height: 1.7; }
.bh-contact { font-family: "IBM Plex Mono", monospace; font-size: 0.86rem; color: #EED5BA; }
.bh-form { display: flex; flex-direction: column; gap: 0.85rem; }
.bh-form input { padding: 0.8rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.08); color: #fff; font-size: 0.92rem; }
.bh-form input::placeholder { color: rgba(255,255,255,0.65); }
.bh-form button { padding: 0.85rem 1.5rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.bh-msg { font-size: 0.86rem; color: #EED5BA; min-height: 1.2em; }
.bh-foot-bar { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.14); font-size: 0.84rem; opacity: 0.72; }
.bh-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .75s cubic-bezier(0.16,1,0.3,1), transform .75s cubic-bezier(0.16,1,0.3,1); }
.bh-rev.vis, .bh-rev.is-visible, .bh-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .bh-grid, .bh-gal, .bh-inq-grid { grid-template-columns: 1fr; }
  .bh-links { display: none; }
}
`,
  js: `
(function () {
  var f = document.getElementById('bh-inq-form');
  var msg = document.getElementById('bh-msg');
  if (f && msg) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.textContent = 'Demo preview: inquiry captured locally. Connect a booking email or backend after export.';
      f.reset();
    });
  }
})();
`,
};
