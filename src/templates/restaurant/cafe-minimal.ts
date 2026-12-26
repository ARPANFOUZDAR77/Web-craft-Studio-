import { WebsiteTemplate } from '../../types';
import { list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const cafeMinimalTemplate: WebsiteTemplate = {
  manifest: {
    id: 'cafe-minimal-001',
    name: 'Neighborhood Cafe',
    category: 'restaurant',
    description: 'A sunlit specialty coffee shop and bakery website with morning menu prices, story, opening hours, and street address.',
    version: '1.0.0',
    addedAt: '2026-10-18',
    style: 'warm',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.cafeCoffee,
    thumbnailPalette: { bg: '#fbf9f6', surface: '#f1ebe3', primary: '#5c4033', accent: '#a47e5c', text: '#2b241f' },
    fields: [
      { name: 'cafe_name', label: 'Cafe Name', type: 'text', required: true, default: 'Kiln Coffee & Bakehouse', section: 'hero' },
      { name: 'tagline', label: 'Tagline', type: 'text', default: 'Small-batch espresso and naturally leavened pastries baked each morning.', section: 'hero' },
      { name: 'photo', label: 'Cafe Photo', type: 'image', default: LOCAL_ASSETS.cafeCoffee, section: 'hero' },
      { name: 'menu', label: 'Coffee & Bakery Menu', type: 'repeatable', section: 'menu', itemLabel: 'Item', default: [
        { name: 'Flat White', price: '$4.75', note: 'Double shot, velvety microfoam' },
        { name: 'Single-Origin Pour Over', price: '$5.50', note: 'Seasonal rotating roast' },
        { name: 'Cardamom Butter Croissant', price: '$4.95', note: 'Fresh from the oven at 7:30 AM' },
        { name: 'Iced Matcha Latte', price: '$5.75', note: 'Ceremonial grade, oat or dairy milk' },
      ], itemFields: [
        { name: 'name', label: 'Item Name', type: 'text', required: true },
        { name: 'price', label: 'Price', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'text' },
      ] },
      { name: 'hours', label: 'Daily Hours', type: 'text', default: 'Every day · 7:00 AM – 4:00 PM', section: 'visit' },
      { name: 'address', label: 'Location', type: 'text', default: '19 Linden Lane, Eastside', section: 'visit' },
    ],
    sections: [
      { id: 'hero', label: 'Morning Banner', defaultEnabled: true },
      { id: 'menu', label: 'Menu Board', defaultEnabled: true },
      { id: 'visit', label: 'Visit Us', defaultEnabled: true },
    ],
    features: ['responsive', 'menu-board'],
    defaultTheme: {
      primaryColor: '#5c4033',
      secondaryColor: '#a47e5c',
      backgroundColor: '#fbf9f6',
      surfaceColor: '#f1ebe3',
      textColor: '#2b241f',
      mutedTextColor: '#6f645b',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 12,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.cafeCoffee],
  renderHtml: (ctx) => {
    const name = str(ctx.data.cafe_name, 'Cafe');
    const photo = ctx.resolveImage(ctx.data.photo, LOCAL_ASSETS.cafeCoffee);
    const items = list(ctx.data.menu);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'cf-hero')}>
        <div class="cf-wrap cf-grid">
          <div class="cf-copy">
            <h1>${ctx.escapeHtml(name)}</h1>
            <p>${ctx.escapeHtml(str(ctx.data.tagline))}</p>
            <a href="#menu" class="cf-btn">Today&rsquo;s Menu</a>
          </div>
          ${photo ? `<img class="cf-img" src="${ctx.escapeAttr(photo)}" alt="${ctx.escapeAttr(name)}" />` : ''}
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('menu') && items.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'menu', 'cf-sec cf-surface')}>
        <div class="cf-wrap">
          <h2>From the Bar &amp; Oven</h2>
          <div class="cf-menu">
            ${items.map((it) => `<div class="cf-item">
              <div><strong>${ctx.escapeHtml(it.name)}</strong>${it.note ? `<small>${ctx.escapeHtml(it.note)}</small>` : ''}</div>
              <span>${ctx.escapeHtml(it.price)}</span>
            </div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('visit')) {
      parts.push(`<footer ${secAttr(ctx, 'visit', 'cf-footer')}>
        <div class="cf-wrap cf-foot">
          <strong>${ctx.escapeHtml(name)}</strong>
          <span>${ctx.escapeHtml(str(ctx.data.hours))}</span>
          <span>${ctx.escapeHtml(str(ctx.data.address))}</span>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.cf-wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }
.cf-hero { padding: var(--wc-space) 0; }
.cf-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 3rem; align-items: center; }
.cf-copy h1 { font-size: clamp(2.2rem, 4.5vw, 3.6rem); font-weight: 400; margin-bottom: 1rem; }
.cf-copy p { color: var(--wc-muted); font-size: 1.05rem; margin-bottom: 2rem; max-width: 36ch; }
.cf-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.8rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 500; }
.cf-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: var(--wc-radius); }
.cf-sec { padding: var(--wc-space) 0; }
.cf-surface { background: var(--wc-surface); }
.cf-sec h2 { font-size: 1.85rem; font-weight: 400; margin-bottom: 2rem; }
.cf-menu { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem 3rem; }
.cf-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; padding-bottom: 1.15rem; border-bottom: 1px solid rgba(43,36,31,0.12); }
.cf-item small { display: block; color: var(--wc-muted); font-size: 0.88rem; margin-top: 0.2rem; }
.cf-item span { font-family: "IBM Plex Mono", monospace; color: var(--wc-primary); font-weight: 500; }
.cf-footer { padding: 2.5rem 0; border-top: 1px solid rgba(43,36,31,0.1); font-size: 0.92rem; color: var(--wc-muted); }
.cf-foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.cf-foot strong { color: var(--wc-text); }
@media (max-width: 740px) { .cf-grid, .cf-menu { grid-template-columns: 1fr; } }
`,
  js: `/* Cafe minimal */`,
};
