import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, formatReadableDate, list, secAttr, str } from '../helpers';

export const goldenAnniversaryTemplate: WebsiteTemplate = {
  manifest: {
    id: 'golden-anniversary-001',
    name: 'Engagement & Anniversary',
    category: 'invitations',
    description: 'Warm champagne celebration invitation for engagements, silver & golden anniversaries, featuring countdown, milestone timeline, and RSVP.',
    style: 'classic',
    layout: 'centered',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'countdown', 'rsvp', 'animations'],
    thumbnailImage: LOCAL_ASSETS.weddingHero,
    thumbnailPalette: {
      bg: '#FBF8F3',
      surface: '#F4EDE1',
      primary: '#6D4C2F',
      accent: '#B58B55',
      text: '#2B2219',
    },
    defaultTheme: {
      primaryColor: '#6D4C2F',
      secondaryColor: '#B58B55',
      backgroundColor: '#FBF8F3',
      surfaceColor: '#F4EDE1',
      textColor: '#2B2219',
      mutedTextColor: '#6C5D4C',
      buttonTextColor: '#FBF8F3',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 8,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Celebration Hero', defaultEnabled: true },
      { id: 'milestones', label: 'Years Together Timeline', optional: true, defaultEnabled: true },
      { id: 'details', label: 'Venue & Calendar', defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP & Toast', defaultEnabled: true },
    ],
    fields: [
      { name: 'occasion', label: 'Occasion Label', type: 'text', section: 'hero', default: 'Celebrating 25 Years Together' },
      { name: 'couple', label: 'Couple Names', type: 'text', required: true, section: 'hero', default: 'Meera & Devraj' },
      { name: 'event_date', label: 'Event Date', type: 'date', required: true, section: 'hero', default: '2027-02-14' },
      { name: 'event_time', label: 'Event Time', type: 'text', section: 'hero', default: '6:30 PM Onwards' },
      { name: 'invite_note', label: 'Invitation Message', type: 'textarea', section: 'hero', default: 'Join our family for an evening of music, dinner, and heartfelt memories as we celebrate a quarter century of love and companionship.' },
      { name: 'hero_image', label: 'Celebration Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.weddingHero },
      {
        name: 'milestones',
        label: 'Milestone Years',
        type: 'repeatable',
        section: 'milestones',
        itemLabel: 'Milestone',
        itemFields: [
          { name: 'year', label: 'Year', type: 'text', default: '2002' },
          { name: 'title', label: 'Moment', type: 'text', default: 'The Wedding Day' },
          { name: 'desc', label: 'Short Note', type: 'textarea', default: 'A joyful winter ceremony surrounded by loved ones.' },
        ],
        default: [
          { year: '2002', title: 'Where It Began', desc: 'Married under marigold canopies with two hundred friends and relatives.' },
          { year: '2009', title: 'Our First Home', desc: 'Moved into a sunlit corner apartment and planted our first jasmine vine.' },
          { year: '2018', title: 'Across New Horizons', desc: 'Took our favorite family journey through the hills of Darjeeling and Sikkim.' },
          { year: '2027', title: 'Twenty-Five Years', desc: 'Gathering once more to toast the next chapter together.' },
        ],
      },
      { name: 'venue_name', label: 'Venue Name', type: 'text', section: 'details', default: 'The Ivory Lawn, Grand Heritage' },
      { name: 'venue_address', label: 'Address', type: 'textarea', section: 'details', default: '18 Park Avenue, South City · Valet parking at Gate 2' },
      { name: 'dress_code', label: 'Dress Code', type: 'text', section: 'details', default: 'Evening Formal · Champagne, Ivory & Deep Emerald' },
      { name: 'contact_phone', label: 'RSVP Contact', type: 'text', section: 'rsvp', default: '+91 98765 01234' },
    ],
  },
  assets: [LOCAL_ASSETS.weddingHero],
  renderHtml: (ctx) => {
    const occasion = ctx.escapeHtml(str(ctx.data.occasion));
    const couple = ctx.escapeHtml(str(ctx.data.couple, 'Meera & Devraj'));
    const rawDate = str(ctx.data.event_date, '2027-02-14');
    const readableDate = ctx.escapeHtml(formatReadableDate(rawDate));
    const time = ctx.escapeHtml(str(ctx.data.event_time));
    const note = ctx.escapeHtml(str(ctx.data.invite_note));
    const venue = ctx.escapeHtml(str(ctx.data.venue_name));
    const addr = ctx.escapeHtml(str(ctx.data.venue_address));
    const dress = ctx.escapeHtml(str(ctx.data.dress_code));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.weddingHero));
    const milestones = list(ctx.data.milestones);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'an-hero')}>
          <div class="an-hero-inner an-rev">
            <p class="an-occ">${occasion}</p>
            <h1>${couple}</h1>
            <p class="an-date">${readableDate} · ${time}</p>
            <div class="an-arch">
              <img src="${heroImg}" alt="${couple}" data-lightbox />
            </div>
            <p class="an-note">${note}</p>
            <div class="an-countdown" data-an-target="${ctx.escapeAttr(rawDate)}">
              <div><strong data-d>00</strong><span>Days</span></div>
              <div><strong data-h>00</strong><span>Hours</span></div>
              <div><strong data-m>00</strong><span>Mins</span></div>
            </div>
          </div>
        </header>`
      : '';

    const timeline = ctx.isSectionEnabled('milestones') && milestones.length
      ? `<section ${secAttr(ctx, 'milestones', 'an-sec an-surface')}>
          <div class="an-wrap">
            <h2 class="an-h2 an-rev">Our Journey Together</h2>
            <div class="an-timeline">
              ${milestones.map((m, idx) => `
                <article class="an-ms an-rev" style="transition-delay:${idx * 0.08}s">
                  <span class="an-yr">${ctx.escapeHtml(str(m.year))}</span>
                  <h3>${ctx.escapeHtml(str(m.title))}</h3>
                  <p>${ctx.escapeHtml(str(m.desc))}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const details = ctx.isSectionEnabled('details')
      ? `<section ${secAttr(ctx, 'details', 'an-sec')}>
          <div class="an-wrap an-details an-rev">
            <h2>Venue &amp; Evening Details</h2>
            <p class="an-v-name">${venue}</p>
            <p class="an-v-addr">${addr}</p>
            ${dress ? `<p class="an-dress"><strong>Attire:</strong> ${dress}</p>` : ''}
            <button type="button" class="an-btn-outline" data-ics-title="${ctx.escapeAttr(`${str(ctx.data.couple)} — ${str(ctx.data.occasion)}`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">
              Save to Calendar (.ics)
            </button>
          </div>
        </section>`
      : '';

    const rsvp = ctx.isSectionEnabled('rsvp')
      ? `<footer ${secAttr(ctx, 'rsvp', 'an-footer')}>
          <div class="an-wrap an-rsvp an-rev">
            <h2>Kindly Confirm Your Presence</h2>
            <form id="an-rsvp-form" class="an-form">
              <input type="text" required placeholder="Your full name" aria-label="Your full name" />
              <select aria-label="Number of guests">
                <option value="1">1 Guest</option>
                <option value="2" selected>2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
              <button type="submit">Send RSVP</button>
            </form>
            <p id="an-rsvp-msg" class="an-msg" role="status"></p>
            <p class="an-foot-note">Questions? Reach us at ${ctx.escapeHtml(str(ctx.data.contact_phone))}</p>
          </div>
        </footer>`
      : '';

    return `${hero}${timeline}${details}${rsvp}`;
  },
  css: `
.an-hero { padding: 4.5rem 1.5rem var(--wc-space); text-align: center; }
.an-hero-inner { max-width: 720px; margin: 0 auto; }
.an-occ { font-size: 0.84rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; }
.an-hero h1 { margin-top: 0.75rem; font-size: clamp(2.4rem, 5.2vw, 4.1rem); font-weight: 400; color: var(--wc-primary); }
.an-date { margin-top: 0.55rem; font-size: 0.96rem; color: var(--wc-muted); }
.an-arch { width: min(360px, 84vw); aspect-ratio: 4/5; margin: 2rem auto; padding: 6px; border: 1px solid var(--wc-secondary); border-radius: 999px 999px var(--wc-radius) var(--wc-radius); overflow: hidden; }
.an-arch img { width: 100%; height: 100%; object-fit: cover; border-radius: 999px 999px 4px 4px; transition: transform .8s ease; }
.an-arch:hover img { transform: scale(1.04); }
.an-note { max-width: 54ch; margin: 0 auto; font-size: 1rem; color: var(--wc-muted); line-height: 1.75; }
.an-countdown { margin: 2rem auto 0; display: inline-flex; gap: 1.75rem; padding: 1rem 2rem; border-top: 1px solid rgba(181,139,85,0.4); border-bottom: 1px solid rgba(181,139,85,0.4); }
.an-countdown strong { display: block; font-family: var(--wc-font-heading); font-size: 1.85rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; line-height: 1; }
.an-countdown span { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--wc-muted); }
.an-sec { padding: var(--wc-space) 1.5rem; }
.an-surface { background: var(--wc-surface); }
.an-wrap { max-width: 960px; margin: 0 auto; }
.an-h2 { text-align: center; font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; color: var(--wc-primary); margin-bottom: 2.5rem; }
.an-timeline { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.an-ms { padding: 1.6rem; background: var(--wc-bg); border: 1px solid rgba(181,139,85,0.28); border-radius: var(--wc-radius); }
.an-yr { font-family: "IBM Plex Mono", monospace; font-size: 0.82rem; color: var(--wc-secondary); font-weight: 600; }
.an-ms h3 { margin-top: 0.45rem; font-size: 1.25rem; font-weight: 400; color: var(--wc-primary); }
.an-ms p { margin-top: 0.4rem; font-size: 0.9rem; color: var(--wc-muted); line-height: 1.65; }
.an-details { text-align: center; max-width: 640px; }
.an-details h2 { font-size: clamp(1.65rem, 3vw, 2.2rem); font-weight: 400; color: var(--wc-primary); }
.an-v-name { margin-top: 1rem; font-size: 1.2rem; font-weight: 600; }
.an-v-addr { margin-top: 0.35rem; color: var(--wc-muted); font-size: 0.95rem; }
.an-dress { margin-top: 1rem; font-size: 0.9rem; color: var(--wc-muted); }
.an-btn-outline { margin-top: 1.75rem; padding: 0.72rem 1.45rem; background: transparent; border: 1px solid var(--wc-primary); color: var(--wc-primary); border-radius: var(--wc-radius); font-size: 0.88rem; font-weight: 600; cursor: pointer; transition: background-color .2s, color .2s; }
.an-btn-outline:hover { background: var(--wc-primary); color: var(--wc-btn-text); }
.an-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem 2.75rem; text-align: center; }
.an-rsvp { max-width: 600px; }
.an-rsvp h2 { font-size: clamp(1.65rem, 3vw, 2.2rem); font-weight: 400; }
.an-form { margin-top: 1.5rem; display: flex; gap: 0.65rem; flex-wrap: wrap; justify-content: center; }
.an-form input, .an-form select { padding: 0.78rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.1); color: #fff; font-size: 0.9rem; }
.an-form input { flex: 1; min-width: 190px; }
.an-form input::placeholder { color: rgba(255,255,255,0.7); }
.an-form select option { color: #111; }
.an-form button { padding: 0.78rem 1.5rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.an-msg { margin-top: 0.85rem; font-size: 0.88rem; min-height: 1.2em; }
.an-foot-note { margin-top: 2rem; font-size: 0.82rem; opacity: 0.75; }
.an-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.an-rev.vis, .an-rev.is-visible, .an-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 720px) { .an-timeline { grid-template-columns: 1fr; } }
`,
  js: `
(function () {
  var box = document.querySelector('[data-an-target]');
  if (box) {
    var target = new Date(box.getAttribute('data-an-target') + 'T18:30:00').getTime();
    function tick() {
      var diff = Math.max(0, target - Date.now());
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      box.querySelector('[data-d]').textContent = String(d).padStart(2, '0');
      box.querySelector('[data-h]').textContent = String(h).padStart(2, '0');
      box.querySelector('[data-m]').textContent = String(m).padStart(2, '0');
    }
    tick();
    setInterval(tick, 30000);
  }
  var form = document.getElementById('an-rsvp-form');
  var msg = document.getElementById('an-rsvp-msg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = form.querySelector('input[type="text"]');
      msg.textContent = 'Thank you, ' + (nameInput ? nameInput.value.trim() : 'friend') + '! Demo RSVP noted locally.';
      form.reset();
    });
  }
})();
`,
};
