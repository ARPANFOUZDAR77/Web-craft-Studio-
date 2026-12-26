import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

export const minimalBotanicalWeddingTemplate: WebsiteTemplate = {
  manifest: {
    id: 'minimal-botanical-wedding-001',
    name: 'Ivory Botanical Wedding',
    category: 'invitations',
    description:
      'A long-form airy editorial white-and-olive destination wedding website with smooth entrance motion, countdown, travel guide, FAQ accordion, calendar export, lightbox photography, and RSVP.',
    version: '2.0.0',
    addedAt: '2026-12-24',
    style: 'minimal',
    layout: 'centered',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.weddingHero,
    thumbnailPalette: { bg: '#fafaf8', surface: '#f1f1ec', primary: '#3d4a3a', accent: '#9a8c73', text: '#242522' },
    fields: [
      { name: 'partner_one', label: 'First Partner Name', type: 'text', required: true, default: 'Clara Bennett', section: 'hero' },
      { name: 'partner_two', label: 'Second Partner Name', type: 'text', required: true, default: 'Julian Hart', section: 'hero' },
      { name: 'wedding_date', label: 'Wedding Date', type: 'date', required: true, default: '2027-06-19', section: 'hero' },
      { name: 'location_line', label: 'City / Region', type: 'text', default: 'Sonoma Valley, California', section: 'hero' },
      { name: 'hero_image', label: 'Floral Arch Photo', type: 'image', default: LOCAL_ASSETS.weddingHero, section: 'hero' },
      { name: 'story', label: 'Our Note', type: 'textarea', default: 'We look forward to gathering our closest friends and family for a quiet summer weekend filled with long-table dinners, laughter, and dancing under the stars.', section: 'story' },
      {
        name: 'schedule',
        label: 'Weekend Timeline',
        type: 'repeatable',
        section: 'schedule',
        itemLabel: 'Event',
        default: [
          { time: 'Fri · 6:00 PM', title: 'Welcome Drinks in the Grove' },
          { time: 'Sat · 4:30 PM', title: 'Garden Ceremony' },
          { time: 'Sat · 5:30 PM', title: 'Aperitivo on the Terrace' },
          { time: 'Sat · 7:30 PM', title: 'Long-Table Dinner & Dancing' },
          { time: 'Sun · 10:30 AM', title: 'Farewell Espresso & Pastries' },
        ],
        itemFields: [
          { name: 'time', label: 'Time', type: 'text', required: true },
          { name: 'title', label: 'Event', type: 'text', required: true },
        ],
      },
      { name: 'travel_note', label: 'Travel & Stay Guide', type: 'textarea', default: 'Fly into San Francisco (SFO) or Oakland (OAK), then enjoy a scenic 75-minute drive north to Sonoma Valley. We have reserved room blocks at The Olive Press Hotel and Meadow Creek Inn.', section: 'travel' },
      { name: 'venue', label: 'Venue', type: 'text', required: true, default: 'Villa Bellavista Gardens', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'What is the dress code?', a: 'Garden formal — breezy linen suits, silk midis, and block heels recommended for the gravel paths and lawn.' },
          { q: 'Is transportation provided?', a: 'Shuttles depart from Sonoma Plaza at 3:45 PM and return hourly from 10:00 PM to midnight.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'email', label: 'RSVP Contact Email', type: 'email', default: 'claraandjulian@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Hero', defaultEnabled: true },
      { id: 'countdown', label: 'Countdown', optional: true, defaultEnabled: true },
      { id: 'story', label: 'Our Note', optional: true, defaultEnabled: true },
      { id: 'schedule', label: 'Timeline', defaultEnabled: true },
      { id: 'travel', label: 'Travel & Stay', optional: true, defaultEnabled: true },
      { id: 'faq', label: 'FAQ', optional: true, defaultEnabled: true },
      { id: 'venue', label: 'Venue & RSVP', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'countdown', 'faq-accordion', 'calendar-ics', 'rsvp-form'],
    defaultTheme: {
      primaryColor: '#3d4a3a',
      secondaryColor: '#9a8c73',
      backgroundColor: '#fafaf8',
      surfaceColor: '#f1f1ec',
      textColor: '#242522',
      mutedTextColor: '#666862',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 4,
      sectionSpacing: 'relaxed',
    },
  },
  assets: [LOCAL_ASSETS.weddingHero],
  renderHtml: (ctx) => {
    const p1 = str(ctx.data.partner_one, 'Clara');
    const p2 = str(ctx.data.partner_two, 'Julian');
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const img = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.weddingHero);
    const schedule = list(ctx.data.schedule);
    const faqs = list(ctx.data.faqs);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'mb-hero')}>
        <nav class="mb-nav" aria-label="Section links">
          <a href="#story">Note</a>
          <a href="#schedule">Weekend</a>
          <a href="#travel">Travel</a>
          <a href="#venue">RSVP</a>
        </nav>
        <div class="mb-in" style="--d:0.06s">
          <p class="mb-kicker">${ctx.escapeHtml(dateLabel)} · ${ctx.escapeHtml(str(ctx.data.location_line))}</p>
          <h1>${ctx.escapeHtml(p1)} <span>&amp;</span> ${ctx.escapeHtml(p2)}</h1>
          ${rawDate ? `<button type="button" class="mb-cal" data-ics-title="${ctx.escapeAttr(`${p1} & ${p2} Wedding`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue))}">Save to Calendar (.ics)</button>` : ''}
        </div>
        ${img ? `<div class="mb-photo mb-in" style="--d:0.25s"><img data-lightbox src="${ctx.escapeAttr(img)}" alt="Minimal botanical wedding arch" /></div>` : ''}
      </header>`);
    }
    if (ctx.isSectionEnabled('countdown') && rawDate) {
      parts.push(`<section ${secAttr(ctx, 'countdown', 'mb-cd-sec')}>
        <div class="mb-narrow mb-rev">
          <div class="mb-cd" data-mb-cd="${ctx.escapeAttr(rawDate)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('story')) {
      parts.push(`<section ${secAttr(ctx, 'story', 'mb-sec')}>
        <div class="mb-narrow mb-rev"><p class="mb-prose">${ctx.escapeHtml(str(ctx.data.story))}</p></div>
      </section>`);
    }
    if (ctx.isSectionEnabled('schedule') && schedule.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'schedule', 'mb-sec mb-surface')}>
        <div class="mb-narrow mb-rev">
          <h2>The Weekend</h2>
          <div class="mb-list">
            ${schedule.map((s) => `<div class="mb-row"><span>${ctx.escapeHtml(s.time)}</span><strong>${ctx.escapeHtml(s.title)}</strong></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('travel')) {
      parts.push(`<section ${secAttr(ctx, 'travel', 'mb-sec')}>
        <div class="mb-narrow mb-rev">
          <h2>Travel &amp; Accommodations</h2>
          <p class="mb-prose">${ctx.escapeHtml(str(ctx.data.travel_note))}</p>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'mb-sec mb-surface')}>
        <div class="mb-narrow">
          <h2 class="mb-rev">Details</h2>
          <div class="mb-faq-list">
            ${faqs.map((f, i) => `<details class="mb-faq mb-rev" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(f.q)}</span><span class="mb-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body mb-ans">${ctx.escapeHtml(f.a)}</div>
            </details>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('venue')) {
      parts.push(`<footer ${secAttr(ctx, 'venue', 'mb-sec mb-footer')}>
        <div class="mb-narrow mb-rev">
          <h2>${ctx.escapeHtml(str(ctx.data.venue))}</h2>
          <form class="mb-form" id="mbForm">
            <input type="text" required name="guest" placeholder="Your name" />
            <button type="submit" class="mb-btn">RSVP</button>
            <p class="mb-msg" id="mbMsg" aria-live="polite"></p>
          </form>
          <p class="mb-foot"><a href="mailto:${ctx.escapeAttr(ctx.data.email)}">${ctx.escapeHtml(str(ctx.data.email))}</a></p>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
@keyframes mbRise { from { opacity: 0; transform: translate3d(0,18px,0); } to { opacity: 1; transform: translate3d(0,0,0); } }
.mb-in { opacity: 0; animation: mbRise 0.8s cubic-bezier(0.16,1,0.3,1) forwards; animation-delay: var(--d,0s); }
.mb-rev { opacity: 0; transform: translate3d(0,20px,0); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1); }
.mb-rev.vis, .mb-rev.is-visible, .mb-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
.mb-hero { padding: 1.5rem 1.5rem 2.5rem; text-align: center; }
.mb-nav { display: flex; justify-content: center; gap: 1.65rem; flex-wrap: wrap; padding: 0.75rem 1rem 2rem; font-size: 0.74rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--wc-muted); }
.mb-nav a { text-decoration: none; border-bottom: 1px solid transparent; padding-bottom: 2px; }
.mb-nav a:hover { color: var(--wc-primary); border-color: var(--wc-secondary); }
.mb-kicker { font-size: 0.76rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; margin-bottom: 1rem; }
.mb-hero h1 { font-size: clamp(2.4rem, 5.5vw, 4.4rem); font-weight: 400; color: var(--wc-primary); margin-bottom: 1rem; }
.mb-hero h1 span { font-style: italic; color: var(--wc-secondary); }
.mb-cal { background: transparent; border: none; border-bottom: 1px solid var(--wc-secondary); color: var(--wc-secondary); font: inherit; font-size: 0.86rem; font-weight: 500; padding: 0.35rem 0.2rem; margin-bottom: 2.25rem; cursor: pointer; }
.mb-photo { max-width: 1020px; margin: 0 auto; overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/9; }
.mb-photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s ease; }
.mb-photo:hover img { transform: scale(1.03); }
.mb-cd-sec { padding: 2.5rem 0; border-top: 1px solid rgba(61,74,58,0.1); border-bottom: 1px solid rgba(61,74,58,0.1); }
.mb-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.mb-cd strong { display: block; font-family: var(--wc-font-heading); font-size: 2.1rem; font-weight: 400; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.mb-cd span { font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--wc-secondary); }
.mb-sec { padding: var(--wc-space) 0; }
.mb-surface { background: var(--wc-surface); }
.mb-footer { border-top: 1px solid rgba(61,74,58,0.12); }
.mb-narrow { max-width: 680px; margin: 0 auto; padding: 0 1.5rem; text-align: center; }
.mb-prose { font-size: 1.12rem; line-height: 1.85; color: var(--wc-muted); }
.mb-sec h2 { font-size: 2rem; font-weight: 400; color: var(--wc-primary); margin-bottom: 1.75rem; }
.mb-list { border-top: 1px solid rgba(61,74,58,0.18); text-align: left; }
.mb-row { display: flex; justify-content: space-between; gap: 1rem; padding: 1.2rem 0; border-bottom: 1px solid rgba(61,74,58,0.14); }
.mb-row span { color: var(--wc-secondary); font-size: 0.9rem; font-weight: 600; }
.mb-row strong { font-family: var(--wc-font-heading); font-weight: 400; font-size: 1.18rem; text-align: right; }
.mb-faq-list { border-top: 1px solid rgba(61,74,58,0.18); text-align: left; }
.mb-faq { border-bottom: 1px solid rgba(61,74,58,0.14); padding: 1.1rem 0; }
.mb-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.12rem; }
.mb-plus { color: var(--wc-secondary); font-size: 1.3rem; transition: transform 0.22s ease; }
.mb-faq[open] .mb-plus { transform: rotate(45deg); }
.mb-ans { padding-top: 0.6rem; font-size: 0.93rem; color: var(--wc-muted); line-height: 1.7; }
.mb-form { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-top: 1.5rem; }
.mb-form input { flex: 1; min-width: 220px; padding: 0.8rem 1rem; border: 1px solid rgba(61,74,58,0.22); border-radius: var(--wc-radius); background: #fff; font: inherit; }
.mb-btn { background: var(--wc-primary); color: var(--wc-btn-text); border: none; padding: 0.8rem 2rem; border-radius: var(--wc-radius); cursor: pointer; font-weight: 500; }
.mb-msg { width: 100%; font-size: 0.9rem; color: var(--wc-primary); min-height: 1.2em; }
.mb-foot { margin-top: 1.5rem; font-size: 0.85rem; color: var(--wc-muted); }
.mb-foot a { color: var(--wc-primary); text-decoration: none; }
@media (max-width: 680px) { .mb-cd { grid-template-columns: repeat(2, 1fr); } .mb-row { flex-direction: column; gap: 0.25rem; } .mb-row strong { text-align: left; } }
@media (prefers-reduced-motion: reduce) { .mb-in, .mb-rev { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; } }
`,
  js: `
(function () {
  var cd = document.querySelector('[data-mb-cd]');
  if (cd) {
    var tgt = new Date(cd.getAttribute('data-mb-cd') + 'T00:00:00').getTime();
    function tick() {
      var d = Math.max(0, tgt - Date.now());
      var set = function (u, v) { var el = cd.querySelector('[data-u="' + u + '"]'); if (el) el.textContent = String(v).padStart(2, '0'); };
      set('d', Math.floor(d / 86400000)); set('h', Math.floor((d % 86400000) / 3600000));
      set('m', Math.floor((d % 3600000) / 60000)); set('s', Math.floor((d % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }
  var f = document.getElementById('mbForm');
  var m = document.getElementById('mbMsg');
  if (f && m) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = f.querySelector('[name="guest"]').value.trim();
      m.textContent = 'Thank you, ' + g + '! Your RSVP has been recorded locally.';
      f.reset();
    });
  }
})();
`,
};
