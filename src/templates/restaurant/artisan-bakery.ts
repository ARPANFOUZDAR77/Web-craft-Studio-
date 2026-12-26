import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const artisanBakeryTemplate: WebsiteTemplate = {
  manifest: {
    id: 'artisan-bakery-001',
    name: 'Artisan Bakery & Patisserie',
    category: 'restaurant',
    description: 'Warm sourdough bakery and pastry shop website with daily bake schedule, menu highlights, craft story, and pre-order inquiry.',
    style: 'warm',
    layout: 'split-hero',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'gallery', 'contact-form'],
    thumbnailImage: LOCAL_ASSETS.artisanBakery,
    thumbnailPalette: {
      bg: '#FAF5EE',
      surface: '#F2E7D8',
      primary: '#4A2C1D',
      accent: '#B4692C',
      text: '#2E1E16',
    },
    defaultTheme: {
      primaryColor: '#4A2C1D',
      secondaryColor: '#B4692C',
      backgroundColor: '#FAF5EE',
      surfaceColor: '#F2E7D8',
      textColor: '#2E1E16',
      mutedTextColor: '#6D5446',
      buttonTextColor: '#FAF5EE',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Bakery Hero', defaultEnabled: true },
      { id: 'bakes', label: 'Daily Bake Menu', defaultEnabled: true },
      { id: 'story', label: 'Our Mill & Starter', optional: true, defaultEnabled: true },
      { id: 'order', label: 'Pre-Order & Visit', defaultEnabled: true },
    ],
    fields: [
      { name: 'shop_name', label: 'Bakery Name', type: 'text', required: true, section: 'hero', default: 'Hearth & Rye' },
      { name: 'headline', label: 'Hero Headline', type: 'text', required: true, section: 'hero', default: 'Naturally leavened loaves, baked before dawn.' },
      { name: 'subheadline', label: 'Intro Copy', type: 'textarea', section: 'hero', default: 'Long-fermented sourdough, cultured-butter croissants, and seasonal fruit galettes pulled fresh from our stone deck oven every morning.' },
      { name: 'hero_image', label: 'Bakery Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.artisanBakery },
      {
        name: 'items',
        label: 'Daily Menu',
        type: 'repeatable',
        section: 'bakes',
        itemLabel: 'Bake',
        itemFields: [
          { name: 'name', label: 'Item Name', type: 'text', default: 'Country Sourdough' },
          { name: 'price', label: 'Price', type: 'text', default: '₹320' },
          { name: 'desc', label: 'Notes', type: 'text', default: '36-hour cold fermentation · crisp blistered crust' },
        ],
        default: [
          { name: 'Country Heritage Sourdough', price: '₹320', desc: 'Stone-milled wheat & rye · 36-hour cold proof' },
          { name: 'Cultured Butter Croissant', price: '₹190', desc: 'Three-day lamination · honeycomb crumb' },
          { name: 'Seeded Khorasan Boule', price: '₹360', desc: 'Toasted flax, sesame & golden pumpkin seeds' },
          { name: 'Cardamom Morning Knot', price: '₹175', desc: 'Freshly cracked green cardamom & brown sugar' },
          { name: 'Dark Chocolate Babka', price: '₹440', desc: '70% single-origin ganache & hazelnut crumble' },
        ],
      },
      { name: 'story_heading', label: 'Craft Story Heading', type: 'text', section: 'story', default: 'Flour, filtered water, sea salt, and patience.' },
      { name: 'story_body', label: 'Craft Story Text', type: 'textarea', section: 'story', default: 'Our wild starter has been fed daily since 2019. By fermenting slowly overnight, every loaf develops deep nutty complexity and stays naturally tender for days.' },
      { name: 'hours', label: 'Opening Hours', type: 'text', section: 'order', default: 'Tue – Sun · 7:30 AM until sold out · Closed Mondays' },
      { name: 'address', label: 'Address', type: 'text', section: 'order', default: '11 Baker Street, Park Circus · +91 98300 55412' },
    ],
  },
  assets: [LOCAL_ASSETS.artisanBakery, LOCAL_ASSETS.cafeCoffee],
  renderHtml: (ctx) => {
    const name = ctx.escapeHtml(str(ctx.data.shop_name, 'Hearth & Rye'));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const sub = ctx.escapeHtml(str(ctx.data.subheadline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.artisanBakery));
    const items = list(ctx.data.items);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'bk-hero')}>
          <nav class="bk-nav">
            <a class="bk-logo" href="#hero">${name}</a>
            <div class="bk-links">
              <a href="#bakes">Daily Bakes</a>
              <a href="#story">Our Craft</a>
              <a href="#order">Pre-Order</a>
            </div>
          </nav>
          <div class="bk-grid">
            <div class="bk-copy bk-rev">
              <p class="bk-kicker">Fresh from the deck oven · 7:30 AM</p>
              <h1>${headline}</h1>
              <p class="bk-sub">${sub}</p>
              <a href="#bakes" class="bk-btn">Explore Today&rsquo;s Bake</a>
            </div>
            <div class="bk-media bk-rev" style="transition-delay:.12s">
              <img src="${heroImg}" alt="${name} fresh loaves and croissants" data-lightbox />
            </div>
          </div>
        </header>`
      : '';

    const bakes = ctx.isSectionEnabled('bakes') && items.length
      ? `<section ${secAttr(ctx, 'bakes', 'bk-sec bk-surface')}>
          <div class="bk-wrap">
            <div class="bk-head bk-rev">
              <h2>From the Morning Table</h2>
              <span>Baked in small batches every morning</span>
            </div>
            <div class="bk-menu">
              ${items.map((it, idx) => `
                <div class="bk-row bk-rev" style="transition-delay:${idx * 0.06}s">
                  <div>
                    <h3>${ctx.escapeHtml(str(it.name))}</h3>
                    <p>${ctx.escapeHtml(str(it.desc))}</p>
                  </div>
                  <span class="bk-price">${ctx.escapeHtml(str(it.price))}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const story = ctx.isSectionEnabled('story')
      ? `<section ${secAttr(ctx, 'story', 'bk-sec')}>
          <div class="bk-wrap bk-story-grid">
            <div class="bk-story-img bk-rev">
              <img src="${LOCAL_ASSETS.cafeCoffee}" alt="Espresso paired with fresh pastry" data-lightbox />
            </div>
            <div class="bk-rev" style="transition-delay:.1s">
              <h2>${ctx.escapeHtml(str(ctx.data.story_heading))}</h2>
              <p>${ctx.escapeHtml(str(ctx.data.story_body))}</p>
              <div class="bk-metrics">
                <div><strong data-count-to="36" data-count-suffix="h">36h</strong><span>Cold fermentation</span></div>
                <div><strong data-count-to="100" data-count-suffix="%">100%</strong><span>Wild levain</span></div>
              </div>
            </div>
          </div>
        </section>`
      : '';

    const order = ctx.isSectionEnabled('order')
      ? `<footer ${secAttr(ctx, 'order', 'bk-footer')}>
          <div class="bk-wrap bk-foot-grid">
            <div class="bk-rev">
              <h2>Reserve a weekend loaf</h2>
              <p>${ctx.escapeHtml(str(ctx.data.hours))}</p>
              <p class="bk-addr">${ctx.escapeHtml(str(ctx.data.address))}</p>
            </div>
            <form id="bk-form" class="bk-form bk-rev">
              <input type="text" required placeholder="Your name" aria-label="Your name" />
              <input type="text" required placeholder="Loaves or pastries to hold" aria-label="Order details" />
              <button type="submit">Hold My Bake</button>
              <p id="bk-msg" class="bk-msg" role="status"></p>
            </form>
          </div>
        </footer>`
      : '';

    return `${hero}${bakes}${story}${order}`;
  },
  css: `
.bk-hero { padding: 1.5rem 1.5rem var(--wc-space); }
.bk-nav { max-width: 1180px; margin: 0 auto 3.25rem; display: flex; justify-content: space-between; align-items: center; }
.bk-logo { font-family: var(--wc-font-heading); font-size: 1.35rem; font-weight: 700; text-decoration: none; color: var(--wc-primary); }
.bk-links { display: flex; gap: 1.75rem; font-size: 0.9rem; color: var(--wc-muted); }
.bk-links a { text-decoration: none; }
.bk-grid { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center; }
.bk-kicker { font-size: 0.82rem; font-weight: 600; color: var(--wc-secondary); margin-bottom: 0.8rem; }
.bk-hero h1 { font-size: clamp(2.2rem, 4.5vw, 3.65rem); font-weight: 400; color: var(--wc-primary); }
.bk-sub { margin-top: 1.1rem; font-size: 1.03rem; color: var(--wc-muted); line-height: 1.75; max-width: 48ch; }
.bk-btn { display: inline-block; margin-top: 1.9rem; padding: 0.85rem 1.65rem; background: var(--wc-primary); color: var(--wc-btn-text); border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; font-size: 0.9rem; transition: transform .2s ease; }
.bk-btn:hover { transform: translateY(-2px); }
.bk-media { overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/10; border: 1px solid rgba(74,44,29,0.16); }
.bk-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .9s ease; }
.bk-media:hover img { transform: scale(1.04); }
.bk-sec { padding: var(--wc-space) 1.5rem; }
.bk-surface { background: var(--wc-surface); }
.bk-wrap { max-width: 1080px; margin: 0 auto; }
.bk-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem; padding-bottom: 0.9rem; border-bottom: 1.5px solid rgba(74,44,29,0.2); }
.bk-head h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; color: var(--wc-primary); }
.bk-head span { font-size: 0.85rem; color: var(--wc-muted); }
.bk-row { display: flex; justify-content: space-between; align-items: baseline; gap: 1.5rem; padding: 1.25rem 0; border-bottom: 1px solid rgba(74,44,29,0.12); transition: transform .2s ease; }
.bk-row:hover { transform: translateX(6px); }
.bk-row h3 { font-size: 1.25rem; font-weight: 400; color: var(--wc-primary); }
.bk-row p { margin-top: 0.25rem; font-size: 0.88rem; color: var(--wc-muted); }
.bk-price { font-family: "IBM Plex Mono", monospace; font-size: 0.95rem; font-weight: 600; color: var(--wc-secondary); flex-shrink: 0; }
.bk-story-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 3rem; align-items: center; }
.bk-story-img { overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 4/3; }
.bk-story-img img { width: 100%; height: 100%; object-fit: cover; }
.bk-story-grid h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; color: var(--wc-primary); }
.bk-story-grid p { margin-top: 1rem; color: var(--wc-muted); line-height: 1.78; }
.bk-metrics { margin-top: 1.75rem; display: flex; gap: 2.5rem; }
.bk-metrics strong { display: block; font-family: var(--wc-font-heading); font-size: 2rem; color: var(--wc-secondary); font-variant-numeric: tabular-nums; }
.bk-metrics span { font-size: 0.8rem; color: var(--wc-muted); }
.bk-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem; }
.bk-foot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.bk-footer h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; }
.bk-footer p { margin-top: 0.65rem; opacity: 0.84; }
.bk-addr { font-size: 0.86rem; opacity: 0.72; }
.bk-form { display: flex; flex-direction: column; gap: 0.85rem; }
.bk-form input { padding: 0.8rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.08); color: #fff; font-size: 0.92rem; }
.bk-form input::placeholder { color: rgba(255,255,255,0.65); }
.bk-form button { padding: 0.85rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.bk-msg { font-size: 0.86rem; color: #F5DEC7; min-height: 1.2em; }
.bk-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.bk-rev.vis, .bk-rev.is-visible, .bk-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .bk-grid, .bk-story-grid, .bk-foot-grid { grid-template-columns: 1fr; }
  .bk-links { display: none; }
}
`,
  js: `
(function () {
  var f = document.getElementById('bk-form');
  var m = document.getElementById('bk-msg');
  if (f && m) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      m.textContent = 'Demo preview: loaf request noted locally. Connect WhatsApp or phone orders after export.';
      f.reset();
    });
  }
})();
`,
};
