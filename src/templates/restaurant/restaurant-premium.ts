import { WebsiteTemplate } from '../../types';
import { list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const restaurantPremiumTemplate: WebsiteTemplate = {
  manifest: {
    id: 'restaurant-premium-001',
    name: 'Fine Dining Restaurant',
    category: 'restaurant',
    description: 'An atmospheric restaurant site with signature dish hero, interactive tabbed menu categories, chef note, hours, and table booking info.',
    version: '1.0.0',
    addedAt: '2026-10-16',
    style: 'dark',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.restaurantDish,
    thumbnailPalette: { bg: '#161412', surface: '#221f1b', primary: '#d4a373', accent: '#f5efe6', text: '#f5efe6' },
    fields: [
      { name: 'name', label: 'Restaurant Name', type: 'text', required: true, default: 'Osteria Sorelle', section: 'hero' },
      { name: 'tagline', label: 'Subtitle', type: 'text', default: 'Wood-fired seasonal kitchen & natural wine bar', section: 'hero' },
      { name: 'hero_image', label: 'Signature Dish Photo', type: 'image', default: LOCAL_ASSETS.restaurantDish, section: 'hero' },
      { name: 'chef_note', label: 'About / Chef Note', type: 'textarea', default: 'Every afternoon we roll fresh pasta by hand and cook over seasoned oak embers using produce sourced from family farms within 40 miles.', section: 'about' },
      { name: 'menu_items', label: 'Menu Items', type: 'repeatable', section: 'menu', itemLabel: 'Dish', default: [
        { category: 'Starters', name: 'Charred Leeks & Hazelnut', price: '$16', description: 'Whipped ricotta, brown butter, lemon zest' },
        { category: 'Starters', name: 'Warm Sourdough & Cultured Butter', price: '$11', description: 'Smoked sea salt, rosemary oil' },
        { category: 'Mains', name: 'Herb Tagliatelle', price: '$28', description: 'Roasted sage, charred citrus, aged pecorino' },
        { category: 'Mains', name: 'Wood-Roasted Sea Bass', price: '$36', description: 'Fennel pollen, saffron broth, olives' },
        { category: 'Desserts', name: 'Olive Oil Cake', price: '$13', description: 'Macerated figs, mascarpone cream' },
      ], itemFields: [
        { name: 'category', label: 'Category', type: 'text', required: true, default: 'Mains' },
        { name: 'name', label: 'Dish Name', type: 'text', required: true },
        { name: 'price', label: 'Price', type: 'text', required: true },
        { name: 'description', label: 'Ingredients / Note', type: 'text' },
      ] },
      { name: 'hours', label: 'Opening Hours', type: 'textarea', default: 'Tuesday – Thursday: 5:30 PM – 10:00 PM\nFriday – Sunday: 5:00 PM – 11:00 PM\nClosed Mondays', section: 'visit' },
      { name: 'address', label: 'Address', type: 'text', default: '74 Alder Street, Historic District', section: 'visit' },
      { name: 'phone', label: 'Reservation Phone', type: 'text', default: '(555) 782-1940', section: 'visit' },
    ],
    sections: [
      { id: 'hero', label: 'Hero Showcase', defaultEnabled: true },
      { id: 'about', label: 'Our Kitchen', optional: true, defaultEnabled: true },
      { id: 'menu', label: 'Interactive Menu', defaultEnabled: true },
      { id: 'visit', label: 'Hours & Reservations', defaultEnabled: true },
    ],
    features: ['responsive', 'menu-tabs', 'reservation-info'],
    defaultTheme: {
      primaryColor: '#d4a373',
      secondaryColor: '#f5efe6',
      backgroundColor: '#161412',
      surfaceColor: '#221f1b',
      textColor: '#f5efe6',
      mutedTextColor: '#b7aea2',
      buttonTextColor: '#161412',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 4,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.restaurantDish],
  renderHtml: (ctx) => {
    const name = str(ctx.data.name, 'Restaurant');
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.restaurantDish);
    const items = list(ctx.data.menu_items);
    const cats = Array.from(new Set(items.map((i) => str(i.category, 'Menu'))));
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'rs-hero')}>
        <div class="rs-wrap rs-split">
          <div>
            <p class="rs-kicker">Seasonal Kitchen</p>
            <h1>${ctx.escapeHtml(name)}</h1>
            <p class="rs-lead">${ctx.escapeHtml(str(ctx.data.tagline))}</p>
            <div class="rs-btns"><a href="#menu" class="rs-btn">View Menu</a><a href="#visit" class="rs-link">Reserve a Table</a></div>
          </div>
          ${heroImg ? `<div class="rs-photo"><img src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(name)}" /></div>` : ''}
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('about')) {
      parts.push(`<section ${secAttr(ctx, 'about', 'rs-sec rs-surface')}>
        <div class="rs-narrow"><p class="rs-note">${ctx.escapeHtml(str(ctx.data.chef_note))}</p></div>
      </section>`);
    }
    if (ctx.isSectionEnabled('menu') && items.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'menu', 'rs-sec')}>
        <div class="rs-narrow">
          <h2>Evening Menu</h2>
          <div class="rs-tabs" id="rsTabs">
            <button type="button" data-cat="all" class="active">All</button>
            ${cats.map((c) => `<button type="button" data-cat="${ctx.escapeAttr(c)}">${ctx.escapeHtml(c)}</button>`).join('')}
          </div>
          <div class="rs-menu-list">
            ${items.map((it) => `<div class="rs-dish" data-cat="${ctx.escapeAttr(str(it.category, 'Menu'))}">
              <div><h3>${ctx.escapeHtml(it.name)}</h3>${it.description ? `<p>${ctx.escapeHtml(it.description)}</p>` : ''}</div>
              <span class="rs-price">${ctx.escapeHtml(it.price)}</span>
            </div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('visit')) {
      parts.push(`<footer ${secAttr(ctx, 'visit', 'rs-sec rs-surface')}>
        <div class="rs-wrap rs-visit">
          <div><h2>Hours</h2><p class="rs-pre">${ctx.escapeHtml(str(ctx.data.hours))}</p></div>
          <div><h2>Reservations</h2><p>Call us to reserve a table or inquire about private dining.</p><p class="rs-phone">${ctx.escapeHtml(str(ctx.data.phone))}</p><p class="rs-muted">${ctx.escapeHtml(str(ctx.data.address))}</p></div>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.rs-wrap { max-width: 1120px; margin: 0 auto; padding: 0 1.5rem; }
.rs-narrow { max-width: 780px; margin: 0 auto; padding: 0 1.5rem; }
.rs-hero { padding: var(--wc-space) 0; }
.rs-split { display: grid; grid-template-columns: 1fr 1.05fr; gap: 3rem; align-items: center; }
.rs-kicker { color: var(--wc-primary); font-size: 0.85rem; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 1rem; }
.rs-hero h1 { font-size: clamp(2.5rem, 5vw, 4.2rem); font-weight: 400; margin-bottom: 1rem; }
.rs-lead { color: var(--wc-muted); font-size: 1.08rem; margin-bottom: 2rem; max-width: 40ch; }
.rs-btns { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.rs-btn { background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.8rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; font-size: 0.9rem; }
.rs-link { text-decoration: none; border-bottom: 1px solid var(--wc-primary); color: var(--wc-primary); padding-bottom: 2px; }
.rs-photo img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: var(--wc-radius); }
.rs-sec { padding: var(--wc-space) 0; }
.rs-surface { background: var(--wc-surface); }
.rs-note { font-family: var(--wc-font-heading); font-size: clamp(1.25rem, 2.5vw, 1.65rem); line-height: 1.55; text-align: center; color: var(--wc-text); }
.rs-sec h2 { font-size: 2rem; font-weight: 400; text-align: center; margin-bottom: 1.5rem; }
.rs-tabs { display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
.rs-tabs button { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: var(--wc-muted); padding: 0.45rem 1.1rem; border-radius: var(--wc-radius); cursor: pointer; font: inherit; font-size: 0.86rem; }
.rs-tabs button.active { background: var(--wc-primary); color: var(--wc-btn-text); border-color: var(--wc-primary); }
.rs-dish { display: flex; justify-content: space-between; gap: 1.5rem; padding: 1.25rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
.rs-dish h3 { font-size: 1.15rem; font-weight: 400; }
.rs-dish p { color: var(--wc-muted); font-size: 0.9rem; margin-top: 0.2rem; }
.rs-price { color: var(--wc-primary); font-family: "IBM Plex Mono", monospace; font-size: 0.95rem; white-space: nowrap; }
.rs-visit { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
.rs-visit h2 { text-align: left; }
.rs-pre { white-space: pre-line; color: var(--wc-muted); line-height: 1.8; }
.rs-phone { font-family: "IBM Plex Mono", monospace; font-size: 1.2rem; color: var(--wc-primary); margin: 0.75rem 0; }
.rs-muted { color: var(--wc-muted); }
@media (max-width: 760px) { .rs-split, .rs-visit { grid-template-columns: 1fr; } }
`,
  js: `
(function () {
  var tabs = document.getElementById('rsTabs');
  if (!tabs) return;
  var btns = tabs.querySelectorAll('button');
  var dishes = document.querySelectorAll('.rs-dish');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var cat = b.getAttribute('data-cat');
      btns.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      dishes.forEach(function (d) {
        d.style.display = (cat === 'all' || d.getAttribute('data-cat') === cat) ? 'flex' : 'none';
      });
    });
  });
})();
`,
};
