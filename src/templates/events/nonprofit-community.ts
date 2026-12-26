import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const nonprofitCommunityTemplate: WebsiteTemplate = {
  manifest: {
    id: 'nonprofit-community-001',
    name: 'Non-Profit & Community',
    category: 'events',
    description: 'Warm mission-driven site for NGOs, neighborhood initiatives, and volunteer drives featuring impact counters, programs, and volunteer signup.',
    style: 'warm',
    layout: 'split-hero',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'contact-form'],
    thumbnailImage: LOCAL_ASSETS.communityGarden,
    thumbnailPalette: {
      bg: '#FBFBF8',
      surface: '#EEF3EC',
      primary: '#234232',
      accent: '#C26D3A',
      text: '#1D2922',
    },
    defaultTheme: {
      primaryColor: '#234232',
      secondaryColor: '#C26D3A',
      backgroundColor: '#FBFBF8',
      surfaceColor: '#EEF3EC',
      textColor: '#1D2922',
      mutedTextColor: '#56645B',
      buttonTextColor: '#FBFBF8',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Mission Hero', defaultEnabled: true },
      { id: 'impact', label: 'Community Impact', defaultEnabled: true },
      { id: 'programs', label: 'Active Programs', defaultEnabled: true },
      { id: 'volunteer', label: 'Join as Volunteer & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'org_name', label: 'Organization Name', type: 'text', required: true, section: 'hero', default: 'GreenRoots Collective' },
      { name: 'headline', label: 'Mission Headline', type: 'text', required: true, section: 'hero', default: 'Growing healthier neighborhoods together.' },
      { name: 'subheadline', label: 'Mission Summary', type: 'textarea', section: 'hero', default: 'We partner with local families, schools, and elders to transform vacant plots into shared food gardens and weekend learning spaces.' },
      { name: 'hero_image', label: 'Community Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.communityGarden },
      {
        name: 'programs',
        label: 'Active Programs',
        type: 'repeatable',
        section: 'programs',
        itemLabel: 'Program',
        itemFields: [
          { name: 'title', label: 'Program Title', type: 'text', default: 'Shared Gardens' },
          { name: 'detail', label: 'Description', type: 'textarea', default: 'Raised cedar beds maintained collectively by nearby families.' },
          { name: 'schedule', label: 'When', type: 'text', default: 'Every Sunday · 8:00 AM' },
        ],
        default: [
          { title: 'Neighborhood Kitchen Gardens', detail: 'Providing soil, heirloom seeds, and drip irrigation kits to create shared urban harvests.', schedule: 'Saturdays · 7:30 AM' },
          { title: 'Youth Soil Workshops', detail: 'Hands-on weekend sessions teaching composting, seed saving, and native pollinators.', schedule: 'Sundays · 9:00 AM' },
          { title: 'Fresh Harvest Sharing', detail: 'Delivering surplus herbs, leafy greens, and fruit baskets directly to local community kitchens.', schedule: 'Wednesdays · 5:00 PM' },
        ],
      },
      { name: 'email', label: 'Contact Email', type: 'email', section: 'volunteer', default: 'join@greenroots.example' },
    ],
  },
  assets: [LOCAL_ASSETS.communityGarden],
  renderHtml: (ctx) => {
    const org = ctx.escapeHtml(str(ctx.data.org_name, 'GreenRoots Collective'));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const sub = ctx.escapeHtml(str(ctx.data.subheadline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.communityGarden));
    const programs = list(ctx.data.programs);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'np-hero')}>
          <nav class="np-nav">
            <a class="np-brand" href="#hero">${org}</a>
            <div class="np-links">
              <a href="#impact">Impact</a>
              <a href="#programs">Programs</a>
              <a href="#volunteer">Volunteer</a>
            </div>
          </nav>
          <div class="np-split">
            <div class="np-copy np-rev">
              <h1>${headline}</h1>
              <p>${sub}</p>
              <a href="#volunteer" class="np-btn">Become a Volunteer</a>
            </div>
            <div class="np-media np-rev" style="transition-delay:.12s">
              <img src="${heroImg}" alt="${org} volunteers working together" data-lightbox />
            </div>
          </div>
        </header>`
      : '';

    const impact = ctx.isSectionEnabled('impact')
      ? `<section ${secAttr(ctx, 'impact', 'np-impact')}>
          <div class="np-wrap np-stat-grid">
            <div class="np-rev"><strong data-count-to="18">18</strong><span>Neighborhood plots</span></div>
            <div class="np-rev" style="transition-delay:.08s"><strong data-count-to="420" data-count-suffix="+">420+</strong><span>Active volunteers</span></div>
            <div class="np-rev" style="transition-delay:.16s"><strong data-count-to="6500" data-count-suffix=" kg">6,500 kg</strong><span>Produce shared</span></div>
            <div class="np-rev" style="transition-delay:.24s"><strong data-count-to="24">24</strong><span>Partner schools</span></div>
          </div>
        </section>`
      : '';

    const programsSec = ctx.isSectionEnabled('programs') && programs.length
      ? `<section ${secAttr(ctx, 'programs', 'np-sec')}>
          <div class="np-wrap">
            <h2 class="np-h2 np-rev">Our Community Programs</h2>
            <div class="np-grid">
              ${programs.map((p, idx) => `
                <article class="np-card np-rev" style="transition-delay:${idx * 0.08}s">
                  <h3>${ctx.escapeHtml(str(p.title))}</h3>
                  <p>${ctx.escapeHtml(str(p.detail))}</p>
                  <div class="np-when">${ctx.escapeHtml(str(p.schedule))}</div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const vol = ctx.isSectionEnabled('volunteer')
      ? `<footer ${secAttr(ctx, 'volunteer', 'np-footer')}>
          <div class="np-wrap np-vol-grid">
            <div class="np-rev">
              <h2>Lend a pair of hands this weekend</h2>
              <p>No gardening experience required—we bring gloves, tools, seedlings, and warm tea.</p>
              <p class="np-mail">${ctx.escapeHtml(str(ctx.data.email))}</p>
            </div>
            <form id="np-form" class="np-form np-rev">
              <input type="text" required placeholder="Full name" aria-label="Full name" />
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <button type="submit">Count Me In</button>
              <p id="np-msg" class="np-msg" role="status"></p>
            </form>
          </div>
        </footer>`
      : '';

    return `${hero}${impact}${programsSec}${vol}`;
  },
  css: `
.np-hero { padding: 1.5rem 1.5rem var(--wc-space); }
.np-nav { max-width: 1180px; margin: 0 auto 3rem; display: flex; justify-content: space-between; align-items: center; }
.np-brand { font-family: var(--wc-font-heading); font-size: 1.25rem; font-weight: 700; text-decoration: none; color: var(--wc-primary); }
.np-links { display: flex; gap: 1.75rem; font-size: 0.9rem; color: var(--wc-muted); }
.np-links a { text-decoration: none; }
.np-split { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center; }
.np-copy h1 { font-size: clamp(2.2rem, 4.5vw, 3.6rem); font-weight: 400; color: var(--wc-primary); }
.np-copy p { margin-top: 1.1rem; font-size: 1.04rem; color: var(--wc-muted); line-height: 1.72; max-width: 48ch; }
.np-btn { display: inline-block; margin-top: 1.9rem; padding: 0.85rem 1.65rem; background: var(--wc-secondary); color: #fff; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; transition: transform .2s ease; }
.np-btn:hover { transform: translateY(-2px); }
.np-media { overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/10; }
.np-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .85s ease; }
.np-media:hover img { transform: scale(1.04); }
.np-impact { background: var(--wc-surface); padding: 2.75rem 1.5rem; border-top: 1px solid rgba(35,66,50,0.08); border-bottom: 1px solid rgba(35,66,50,0.08); }
.np-wrap { max-width: 1180px; margin: 0 auto; }
.np-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; text-align: center; }
.np-stat-grid strong { display: block; font-family: var(--wc-font-heading); font-size: 2.2rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.np-stat-grid span { font-size: 0.84rem; color: var(--wc-muted); }
.np-sec { padding: var(--wc-space) 1.5rem; }
.np-h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; color: var(--wc-primary); margin-bottom: 2.25rem; }
.np-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.np-card { padding: 2rem; background: var(--wc-surface); border-radius: var(--wc-radius); border: 1px solid rgba(35,66,50,0.1); display: flex; flex-direction: column; transition: transform .25s ease; }
.np-card:hover { transform: translateY(-4px); }
.np-card h3 { font-size: 1.25rem; font-weight: 400; color: var(--wc-primary); }
.np-card p { margin-top: 0.7rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.np-when { margin-top: 1.25rem; font-size: 0.82rem; font-weight: 600; color: var(--wc-secondary); }
.np-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem; }
.np-vol-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.np-footer h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; }
.np-footer p { margin-top: 0.7rem; opacity: 0.84; line-height: 1.7; }
.np-mail { font-family: "IBM Plex Mono", monospace; font-size: 0.86rem; color: #F5DEC7; }
.np-form { display: flex; flex-direction: column; gap: 0.85rem; }
.np-form input { padding: 0.8rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.08); color: #fff; font-size: 0.92rem; }
.np-form input::placeholder { color: rgba(255,255,255,0.65); }
.np-form button { padding: 0.85rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.np-msg { font-size: 0.86rem; color: #F5DEC7; min-height: 1.2em; }
.np-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.np-rev.vis, .np-rev.is-visible, .np-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .np-split, .np-grid, .np-vol-grid { grid-template-columns: 1fr; }
  .np-stat-grid { grid-template-columns: repeat(2, 1fr); }
  .np-links { display: none; }
}
`,
  js: `
(function () {
  var f = document.getElementById('np-form');
  var m = document.getElementById('np-msg');
  if (f && m) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      m.textContent = 'Thank you for volunteering! Demo signup saved locally.';
      f.reset();
    });
  }
})();
`,
};
