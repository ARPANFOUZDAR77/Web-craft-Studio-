import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const editorialJournalTemplate: WebsiteTemplate = {
  manifest: {
    id: 'editorial-journal-001',
    name: 'Editorial Journal & Magazine',
    category: 'creative',
    description: 'Long-form independent publication template with featured essays, issue archive, contributor notes, and local newsletter signup.',
    style: 'editorial',
    layout: 'magazine',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'gallery', 'newsletter', 'animations'],
    thumbnailImage: LOCAL_ASSETS.creativeStudio,
    thumbnailPalette: {
      bg: '#F7F5F0',
      surface: '#EFEBE2',
      primary: '#1E2421',
      accent: '#8B4A2B',
      text: '#1E2421',
    },
    defaultTheme: {
      primaryColor: '#1E2421',
      secondaryColor: '#8B4A2B',
      backgroundColor: '#F7F5F0',
      surfaceColor: '#EFEBE2',
      textColor: '#1E2421',
      mutedTextColor: '#5C5A52',
      buttonTextColor: '#F7F5F0',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 4,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'masthead', label: 'Masthead & Featured Story', defaultEnabled: true },
      { id: 'essays', label: 'Latest Essays', defaultEnabled: true },
      { id: 'photoessay', label: 'Visual Essay', optional: true, defaultEnabled: true },
      { id: 'about', label: 'About the Publication', optional: true, defaultEnabled: true },
      { id: 'newsletter', label: 'Reader Dispatch', optional: true, defaultEnabled: true },
      { id: 'footer', label: 'Colophon & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'pub_name', label: 'Publication Name', type: 'text', required: true, section: 'masthead', default: 'Northlight Review' },
      { name: 'issue_label', label: 'Current Issue', type: 'text', section: 'masthead', default: 'Issue 14 · Winter Edition' },
      { name: 'lead_title', label: 'Lead Feature Headline', type: 'text', required: true, section: 'masthead', default: 'Spaces designed for quiet thinking and unhurried craft.' },
      { name: 'lead_excerpt', label: 'Lead Excerpt', type: 'textarea', section: 'masthead', default: 'An architectural walk through independent workshops, sunlit reading rooms, and studios that prioritize permanence over speed.' },
      { name: 'lead_author', label: 'Lead Author', type: 'text', section: 'masthead', default: 'By Mira Chatterjee · 11 min read' },
      { name: 'hero_image', label: 'Lead Photograph', type: 'image', section: 'masthead', default: LOCAL_ASSETS.creativeStudio },
      {
        name: 'essays',
        label: 'Featured Essays',
        type: 'repeatable',
        section: 'essays',
        itemLabel: 'Essay',
        itemFields: [
          { name: 'kicker', label: 'Section / Topic', type: 'text', default: 'Design' },
          { name: 'title', label: 'Title', type: 'text', required: true, default: 'Essay Title' },
          { name: 'summary', label: 'Summary', type: 'textarea', default: 'Short editorial abstract.' },
          { name: 'meta', label: 'Author & Read Time', type: 'text', default: '6 min read' },
        ],
        default: [
          {
            kicker: 'Architecture',
            title: 'Courtyards that cool the city naturally',
            summary: 'How vernacular brick lattices and deep eaves outperform sealed glass towers across humid summers.',
            meta: 'Kabir Sen · 8 min read',
          },
          {
            kicker: 'Craft & Objects',
            title: 'The return of repairable desk tools',
            summary: 'Inside three small-batch manufacturers crafting instruments built to outlast software cycles.',
            meta: 'Elena Novak · 6 min read',
          },
          {
            kicker: 'Photography',
            title: 'Shooting winter fog on medium format',
            summary: 'Notes on exposure, stillness, and waiting three hours for a single quiet horizon line.',
            meta: 'Soren Lindqvist · 9 min read',
          },
        ],
      },
      { name: 'essay_photo_1', label: 'Visual Essay Photo 1', type: 'image', section: 'photoessay', default: LOCAL_ASSETS.photoLandscape },
      { name: 'essay_photo_2', label: 'Visual Essay Photo 2', type: 'image', section: 'photoessay', default: LOCAL_ASSETS.cafeCoffee },
      { name: 'essay_caption', label: 'Visual Essay Caption', type: 'textarea', section: 'photoessay', default: 'Morning studies across misty valleys and ceramic coffee bars photographed between October and December.' },
      { name: 'about_heading', label: 'About Heading', type: 'text', section: 'about', default: 'Independent journalism printed slowly, read deeply.' },
      { name: 'about_body', label: 'About Text', type: 'textarea', section: 'about', default: 'Founded by writers, designers, and photographers, Northlight Review publishes quarterly essays examining design, architecture, travel, and creative work without ad clutter or algorithmic feeds.' },
      { name: 'newsletter_heading', label: 'Newsletter Heading', type: 'text', section: 'newsletter', default: 'Receive our Sunday reading dispatch.' },
      { name: 'contact_email', label: 'Editorial Email', type: 'email', section: 'footer', default: 'editors@northlightreview.example' },
    ],
  },
  assets: [LOCAL_ASSETS.creativeStudio, LOCAL_ASSETS.photoLandscape, LOCAL_ASSETS.cafeCoffee],
  renderHtml: (ctx) => {
    const pub = ctx.escapeHtml(str(ctx.data.pub_name, 'Northlight Review'));
    const issue = ctx.escapeHtml(str(ctx.data.issue_label));
    const leadTitle = ctx.escapeHtml(str(ctx.data.lead_title));
    const leadExcerpt = ctx.escapeHtml(str(ctx.data.lead_excerpt));
    const leadAuthor = ctx.escapeHtml(str(ctx.data.lead_author));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.creativeStudio));
    const p1 = ctx.escapeAttr(ctx.resolveImage(ctx.data.essay_photo_1, LOCAL_ASSETS.photoLandscape));
    const p2 = ctx.escapeAttr(ctx.resolveImage(ctx.data.essay_photo_2, LOCAL_ASSETS.cafeCoffee));
    const caption = ctx.escapeHtml(str(ctx.data.essay_caption));
    const essays = list(ctx.data.essays);

    const masthead = ctx.isSectionEnabled('masthead')
      ? `<header ${secAttr(ctx, 'masthead', 'ed-hero')}>
          <nav class="ed-nav">
            <a class="ed-brand" href="#masthead">${pub}</a>
            <div class="ed-links">
              <a href="#essays">Essays</a>
              <a href="#photoessay">Visuals</a>
              <a href="#about">About</a>
              <a href="#newsletter">Subscribe</a>
            </div>
          </nav>
          <div class="ed-lead">
            <div class="ed-lead-copy ed-rev">
              <p class="ed-issue">${issue}</p>
              <h1>${leadTitle}</h1>
              <p class="ed-excerpt">${leadExcerpt}</p>
              <p class="ed-byline">${leadAuthor}</p>
              <a href="#essays" class="ed-cta">Read this issue</a>
            </div>
            <div class="ed-lead-media ed-rev" style="transition-delay:.12s">
              <img src="${heroImg}" alt="${leadTitle}" data-lightbox />
            </div>
          </div>
        </header>`
      : '';

    const essaysSec = ctx.isSectionEnabled('essays') && essays.length
      ? `<section ${secAttr(ctx, 'essays', 'ed-sec')}>
          <div class="ed-wrap">
            <div class="ed-sec-head ed-rev">
              <h2>Selected Essays</h2>
              <span>${issue}</span>
            </div>
            <div class="ed-grid">
              ${essays.map((e, idx) => `
                <article class="ed-card ed-rev" style="transition-delay:${idx * 0.08}s">
                  <div class="ed-num">0${idx + 1} · ${ctx.escapeHtml(str(e.kicker, 'Essay'))}</div>
                  <h3>${ctx.escapeHtml(str(e.title))}</h3>
                  <p>${ctx.escapeHtml(str(e.summary))}</p>
                  <div class="ed-meta">${ctx.escapeHtml(str(e.meta))}</div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const visualSec = ctx.isSectionEnabled('photoessay')
      ? `<section ${secAttr(ctx, 'photoessay', 'ed-sec ed-surface')}>
          <div class="ed-wrap">
            <div class="ed-sec-head ed-rev">
              <h2>Visual Essay</h2>
              <span>Click any frame to inspect</span>
            </div>
            <div class="ed-visuals ed-rev">
              <figure><img src="${p1}" alt="Visual essay photograph 1" data-lightbox /></figure>
              <figure><img src="${p2}" alt="Visual essay photograph 2" data-lightbox /></figure>
            </div>
            <p class="ed-caption ed-rev">${caption}</p>
          </div>
        </section>`
      : '';

    const aboutSec = ctx.isSectionEnabled('about')
      ? `<section ${secAttr(ctx, 'about', 'ed-sec')}>
          <div class="ed-wrap ed-about ed-rev">
            <h2>${ctx.escapeHtml(str(ctx.data.about_heading))}</h2>
            <p>${ctx.escapeHtml(str(ctx.data.about_body))}</p>
          </div>
        </section>`
      : '';

    const newsSec = ctx.isSectionEnabled('newsletter')
      ? `<section ${secAttr(ctx, 'newsletter', 'ed-sec ed-surface')}>
          <div class="ed-wrap ed-news ed-rev">
            <h2>${ctx.escapeHtml(str(ctx.data.newsletter_heading))}</h2>
            <p>One quiet essay and three curated reads every Sunday morning. No tracking, ever.</p>
            <form class="ed-form" id="ed-sub-form">
              <input type="email" required placeholder="you@example.com" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
            <p class="ed-feedback" id="ed-feedback" role="status"></p>
          </div>
        </section>`
      : '';

    const footer = ctx.isSectionEnabled('footer')
      ? `<footer ${secAttr(ctx, 'footer', 'ed-footer')}>
          <div class="ed-wrap ed-foot-row">
            <span><strong>${pub}</strong> · ${issue}</span>
            <span>${ctx.escapeHtml(str(ctx.data.contact_email))}</span>
          </div>
        </footer>`
      : '';

    return `${masthead}${essaysSec}${visualSec}${aboutSec}${newsSec}${footer}`;
  },
  css: `
.ed-hero { padding: 1.5rem 1.5rem var(--wc-space); border-bottom: 1px solid rgba(30,36,33,0.14); }
.ed-nav { max-width: 1180px; margin: 0 auto 3rem; display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; padding-bottom: 1rem; border-bottom: 1.5px solid var(--wc-primary); }
.ed-brand { font-family: var(--wc-font-heading); font-size: 1.35rem; font-weight: 700; text-decoration: none; letter-spacing: -0.02em; }
.ed-links { display: flex; gap: 1.5rem; font-size: 0.88rem; }
.ed-links a { text-decoration: none; color: var(--wc-muted); transition: color .2s ease; }
.ed-links a:hover { color: var(--wc-primary); }
.ed-lead { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center; }
.ed-issue { font-size: 0.8rem; color: var(--wc-secondary); font-weight: 600; margin-bottom: 1rem; }
.ed-lead h1 { font-size: clamp(2.1rem, 4.2vw, 3.45rem); font-weight: 400; letter-spacing: -0.025em; margin-bottom: 1.25rem; }
.ed-excerpt { font-size: 1.05rem; color: var(--wc-muted); line-height: 1.7; max-width: 52ch; }
.ed-byline { margin-top: 1.15rem; font-size: 0.82rem; color: var(--wc-muted); font-weight: 500; }
.ed-cta { display: inline-block; margin-top: 1.75rem; padding: 0.78rem 1.5rem; background: var(--wc-primary); color: var(--wc-btn-text); text-decoration: none; border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 500; transition: transform .22s ease, opacity .2s ease; }
.ed-cta:hover { transform: translateY(-2px); opacity: 0.92; }
.ed-lead-media { overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/10; border: 1px solid rgba(30,36,33,0.12); }
.ed-lead-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(0.16,1,0.3,1); }
.ed-lead-media:hover img { transform: scale(1.04); }
.ed-sec { padding: var(--wc-space) 1.5rem; }
.ed-surface { background: var(--wc-surface); }
.ed-wrap { max-width: 1180px; margin: 0 auto; }
.ed-sec-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(30,36,33,0.16); margin-bottom: 2.25rem; }
.ed-sec-head h2 { font-size: clamp(1.65rem, 2.8vw, 2.25rem); font-weight: 400; }
.ed-sec-head span { font-size: 0.82rem; color: var(--wc-muted); }
.ed-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.ed-card { padding: 1.75rem 0; border-bottom: 1px solid rgba(30,36,33,0.12); display: flex; flex-direction: column; transition: transform .25s ease; }
.ed-card:hover { transform: translateY(-4px); }
.ed-num { font-size: 0.78rem; font-weight: 600; color: var(--wc-secondary); margin-bottom: 0.85rem; }
.ed-card h3 { font-size: 1.4rem; font-weight: 400; margin-bottom: 0.75rem; line-height: 1.25; }
.ed-card p { font-size: 0.94rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.ed-meta { margin-top: 1.25rem; font-size: 0.8rem; color: var(--wc-muted); }
.ed-visuals { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 1.5rem; }
.ed-visuals figure { margin: 0; overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/10; border: 1px solid rgba(30,36,33,0.1); }
.ed-visuals img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s ease; }
.ed-visuals figure:hover img { transform: scale(1.04); }
.ed-caption { margin-top: 1.25rem; font-size: 0.9rem; color: var(--wc-muted); max-width: 65ch; }
.ed-about { display: grid; grid-template-columns: 1fr 1.2fr; gap: 2.5rem; align-items: start; }
.ed-about h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 400; }
.ed-about p { font-size: 1.05rem; color: var(--wc-muted); line-height: 1.78; }
.ed-news { max-width: 620px; text-align: center; margin: 0 auto; }
.ed-news h2 { font-size: clamp(1.6rem, 2.8vw, 2.2rem); font-weight: 400; }
.ed-news p { margin-top: 0.65rem; font-size: 0.95rem; color: var(--wc-muted); }
.ed-form { margin-top: 1.5rem; display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; }
.ed-form input { flex: 1; min-width: 220px; padding: 0.75rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(30,36,33,0.22); background: var(--wc-bg); font-size: 0.92rem; color: var(--wc-text); }
.ed-form button { padding: 0.75rem 1.5rem; border: none; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); font-weight: 600; cursor: pointer; }
.ed-feedback { margin-top: 0.85rem; font-size: 0.86rem; color: var(--wc-secondary); font-weight: 500; min-height: 1.2em; }
.ed-footer { border-top: 1px solid rgba(30,36,33,0.14); padding: 2rem 1.5rem; font-size: 0.84rem; color: var(--wc-muted); }
.ed-foot-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
.ed-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.ed-rev.vis, .ed-rev.is-visible, .ed-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .ed-lead, .ed-grid, .ed-visuals, .ed-about { grid-template-columns: 1fr; gap: 1.75rem; }
  .ed-links { display: none; }
}
`,
  js: `
(function () {
  var form = document.getElementById('ed-sub-form');
  var fb = document.getElementById('ed-feedback');
  if (form && fb) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var email = input ? input.value.trim() : '';
      fb.textContent = 'Demo preview: "' + email + '" noted locally. Connect your mailing tool after export.';
      form.reset();
    });
  }
})();
`,
};
