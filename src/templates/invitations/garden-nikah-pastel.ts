import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

const ARCH_STAR = `<svg class="gn-star" viewBox="0 0 100 100" fill="none" aria-hidden="true">
  <g stroke="currentColor" stroke-width="1">
    <rect x="20" y="20" width="60" height="60" opacity="0.55"/>
    <rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)" opacity="0.55"/>
    <circle cx="50" cy="50" r="16" opacity="0.7"/>
  </g>
</svg>`;

export const gardenNikahPastelTemplate: WebsiteTemplate = {
  manifest: {
    id: 'garden-nikah-pastel-001',
    name: 'Garden Nikah & Walima',
    category: 'invitations',
    description:
      'A serene long-form sage-and-ivory Nikah invitation featuring an animated geometric emblem, live countdown, family blessings, story note, ceremony timeline, guest FAQ, calendar export, and warm RSVP.',
    version: '2.0.0',
    addedAt: '2026-12-24',
    style: 'editorial',
    layout: 'centered',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.weddingHero,
    thumbnailPalette: { bg: '#f6f8f5', surface: '#e9efe7', primary: '#365344', accent: '#b08b57', text: '#202c25' },
    fields: [
      { name: 'invocation', label: 'Opening Blessing', type: 'text', default: 'Bismillah-ir-Rahman-ir-Rahim', section: 'hero' },
      { name: 'bride_name', label: 'Bride Name', type: 'text', required: true, default: 'Zoya Rahman', section: 'hero' },
      { name: 'groom_name', label: 'Groom Name', type: 'text', required: true, default: 'Ayaan Siddiqui', section: 'hero' },
      { name: 'verse', label: 'Invitation Note', type: 'textarea', default: 'With gratitude to the Almighty and the blessings of our parents, we request the honor of your presence and duas at our Nikah and Walima celebrations.', section: 'hero' },
      { name: 'wedding_date', label: 'Nikah Date', type: 'date', required: true, default: '2027-04-09', section: 'hero' },
      { name: 'hero_image', label: 'Garden Venue Photo', type: 'image', default: LOCAL_ASSETS.weddingHero, section: 'hero' },
      { name: 'bride_family', label: 'Bride’s Family', type: 'text', default: 'Daughter of Mrs. Yasmin & Mr. Tariq Rahman', section: 'families' },
      { name: 'groom_family', label: 'Groom’s Family', type: 'text', default: 'Son of Mrs. Farah & Mr. Imran Siddiqui', section: 'families' },
      { name: 'story_text', label: 'Our Journey', type: 'textarea', default: 'Brought together by faith, family, and a shared love for quiet evenings, books, and travel, we are deeply grateful to begin this next chapter surrounded by everyone we cherish.', section: 'story' },
      {
        name: 'events',
        label: 'Ceremonies',
        type: 'repeatable',
        section: 'events',
        itemLabel: 'Event',
        default: [
          { date: 'Apr 08 · 6:00 PM', title: 'Mehendi & Dholak', detail: 'Henna evening with family songs and warm chai · Courtyard Lawn' },
          { date: 'Apr 09 · 4:30 PM', title: 'Nikah Ceremony', detail: 'Sacred vows followed by dua & sweet dates · Garden Pavilion' },
          { date: 'Apr 10 · 7:30 PM', title: 'Walima Reception', detail: 'Dinner celebration welcoming guests and family · Grand Hall' },
        ],
        itemFields: [
          { name: 'date', label: 'Date & Time', type: 'text', required: true },
          { name: 'title', label: 'Ceremony', type: 'text', required: true },
          { name: 'detail', label: 'Venue & Note', type: 'textarea' },
        ],
      },
      { name: 'venue_name', label: 'Venue Name', type: 'text', required: true, default: 'Rosewood Conservatory Gardens', section: 'venue' },
      { name: 'venue_address', label: 'Address', type: 'text', default: 'Park Circus Avenue, Kolkata 700017', section: 'venue' },
      { name: 'maps_url', label: 'Google Maps Link', type: 'url', default: 'https://maps.google.com', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest Notes & FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'What is the suggested dress code?', a: 'Soft pastels, sage, ivory, champagne, or classic modest festive attire suit the garden conservatory beautifully.' },
          { q: 'Will separate seating be available during the Nikah?', a: 'Yes — comfortable family and segregated seating arrangements are thoughtfully prepared for the Nikah ceremony.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'contact_email', label: 'Family Email', type: 'email', default: 'zoya.ayaan@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Hero Banner', defaultEnabled: true },
      { id: 'countdown', label: 'Nikah Countdown', optional: true, defaultEnabled: true },
      { id: 'families', label: 'Families & Blessings', optional: true, defaultEnabled: true },
      { id: 'story', label: 'Our Journey', optional: true, defaultEnabled: true },
      { id: 'events', label: 'Ceremony Timeline', defaultEnabled: true },
      { id: 'venue', label: 'Venue', defaultEnabled: true },
      { id: 'faq', label: 'Guest FAQ', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP & Duas', optional: true, defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'countdown', 'faq-accordion', 'calendar-ics', 'rsvp-form', 'maps-link'],
    defaultTheme: {
      primaryColor: '#365344',
      secondaryColor: '#b08b57',
      backgroundColor: '#f6f8f5',
      surfaceColor: '#e9efe7',
      textColor: '#202c25',
      mutedTextColor: '#56685d',
      buttonTextColor: '#ffffff',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 12,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.weddingHero],
  renderHtml: (ctx) => {
    const bride = str(ctx.data.bride_name, 'Zoya');
    const groom = str(ctx.data.groom_name, 'Ayaan');
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.weddingHero);
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const events = list(ctx.data.events);
    const faqs = list(ctx.data.faqs);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'gn-hero')}>
        <div class="gn-star-bg">${ARCH_STAR}</div>
        <nav class="gn-nav" aria-label="Section links">
          <a href="#families">Families</a>
          <a href="#story">Story</a>
          <a href="#events">Events</a>
          <a href="#venue">Venue</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <div class="gn-narrow gn-in" style="--d:0.08s">
          <p class="gn-inv">${ctx.escapeHtml(str(ctx.data.invocation))}</p>
          <h1>${ctx.escapeHtml(bride)} <span>&amp;</span> ${ctx.escapeHtml(groom)}</h1>
          <p class="gn-date">${ctx.escapeHtml(dateLabel)}</p>
          <p class="gn-verse">${ctx.escapeHtml(str(ctx.data.verse))}</p>
          <div class="gn-btns">
            <a href="#rsvp" class="gn-btn">Confirm Attendance</a>
            ${rawDate ? `<button type="button" class="gn-btn-out" data-ics-title="${ctx.escapeAttr(`${bride} & ${groom} — Nikah`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">Save Date (.ics)</button>` : ''}
          </div>
        </div>
        ${heroImg ? `<div class="gn-frame gn-in" style="--d:0.28s"><img data-lightbox src="${ctx.escapeAttr(heroImg)}" alt="Garden Nikah venue" /></div>` : ''}
      </header>`);
    }
    if (ctx.isSectionEnabled('countdown') && rawDate) {
      parts.push(`<section ${secAttr(ctx, 'countdown', 'gn-cd-bar')}>
        <div class="gn-narrow gn-rev">
          <div class="gn-cd" data-gn-cd="${ctx.escapeAttr(rawDate)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('families')) {
      parts.push(`<section ${secAttr(ctx, 'families', 'gn-sec gn-surface')}>
        <div class="gn-wide gn-rev">
          <h2>With Our Parents&rsquo; Blessings</h2>
          <div class="gn-fam-grid">
            <div class="gn-fam"><span>Bride&rsquo;s Family</span><h3>${ctx.escapeHtml(bride)}</h3><p>${ctx.escapeHtml(str(ctx.data.bride_family))}</p></div>
            <div class="gn-fam"><span>Groom&rsquo;s Family</span><h3>${ctx.escapeHtml(groom)}</h3><p>${ctx.escapeHtml(str(ctx.data.groom_family))}</p></div>
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('story')) {
      parts.push(`<section ${secAttr(ctx, 'story', 'gn-sec')}>
        <div class="gn-narrow gn-rev">
          <h2>Our Story</h2>
          <p class="gn-verse">${ctx.escapeHtml(str(ctx.data.story_text))}</p>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('events') && events.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'events', 'gn-sec gn-surface')}>
        <div class="gn-narrow">
          <h2 class="gn-rev">Celebrations</h2>
          <div class="gn-list">
            ${events.map((ev, i) => `<div class="gn-row gn-rev" style="--st:${(i * 0.08).toFixed(2)}s"><span>${ctx.escapeHtml(ev.date)}</span><div><h3>${ctx.escapeHtml(ev.title)}</h3><p>${ctx.escapeHtml(ev.detail)}</p></div></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('venue')) {
      parts.push(`<section ${secAttr(ctx, 'venue', 'gn-sec')}>
        <div class="gn-narrow gn-rev">
          <h2>${ctx.escapeHtml(str(ctx.data.venue_name))}</h2>
          <p class="gn-muted">${ctx.escapeHtml(str(ctx.data.venue_address))}</p>
          ${ctx.data.maps_url ? `<a class="gn-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">Open Directions &rarr;</a>` : ''}
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'gn-sec gn-surface')}>
        <div class="gn-narrow">
          <h2 class="gn-rev">Guest Notes</h2>
          <div class="gn-faq-list">
            ${faqs.map((f, i) => `<details class="gn-faq gn-rev" style="--st:${(i * 0.06).toFixed(2)}s" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(f.q)}</span><span class="gn-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body gn-ans">${ctx.escapeHtml(f.a)}</div>
            </details>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('rsvp')) {
      parts.push(`<footer ${secAttr(ctx, 'rsvp', 'gn-sec gn-footer')}>
        <div class="gn-narrow gn-rev">
          <h2>RSVP &amp; Warm Duas</h2>
          <form class="gn-form" id="gnForm">
            <input type="text" name="guest" required placeholder="Your full name" />
            <button type="submit" class="gn-btn">Respond</button>
            <p class="gn-msg" id="gnMsg" aria-live="polite"></p>
          </form>
          <p class="gn-foot">${ctx.escapeHtml(bride)} &amp; ${ctx.escapeHtml(groom)} · <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a></p>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
@keyframes gnRise { from { opacity: 0; transform: translate3d(0,22px,0); } to { opacity: 1; transform: translate3d(0,0,0); } }
@keyframes gnTurn { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
.gn-in { opacity: 0; animation: gnRise 0.85s cubic-bezier(0.16,1,0.3,1) forwards; animation-delay: var(--d,0s); }
.gn-rev { opacity: 0; transform: translate3d(0,20px,0); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--st,0s); }
.gn-rev.vis, .gn-rev.is-visible, .gn-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
.gn-hero { position: relative; overflow: hidden; padding: 1.5rem 1.5rem 2.75rem; text-align: center; }
.gn-nav { position: relative; z-index: 3; display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap; padding: 0.75rem 1rem 2rem; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-muted); }
.gn-nav a { text-decoration: none; border-bottom: 1px solid transparent; padding-bottom: 2px; }
.gn-nav a:hover { color: var(--wc-primary); border-color: var(--wc-secondary); }
.gn-star-bg { position: absolute; top: 24%; left: 50%; width: 440px; height: 440px; color: var(--wc-secondary); opacity: 0.14; pointer-events: none; animation: gnTurn 110s linear infinite; }
.gn-narrow { position: relative; z-index: 2; max-width: 720px; margin: 0 auto; padding: 0 1rem; text-align: center; }
.gn-wide { max-width: 920px; margin: 0 auto; padding: 0 1.5rem; text-align: center; }
.gn-inv { font-style: italic; font-size: 0.95rem; color: var(--wc-secondary); margin-bottom: 1rem; }
.gn-hero h1 { font-size: clamp(2.4rem, 5.5vw, 4.2rem); font-weight: 400; color: var(--wc-primary); margin-bottom: 0.65rem; }
.gn-hero h1 span { font-style: italic; color: var(--wc-secondary); }
.gn-date { font-size: 0.85rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; margin-bottom: 1rem; }
.gn-verse { color: var(--wc-muted); max-width: 560px; margin: 0 auto 1.85rem; line-height: 1.75; }
.gn-btns { display: flex; justify-content: center; align-items: center; gap: 0.9rem; flex-wrap: wrap; }
.gn-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); border: none; padding: 0.85rem 2rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 500; cursor: pointer; transition: transform 0.2s; }
.gn-btn:hover { transform: translateY(-2px); }
.gn-btn-out { background: transparent; border: none; border-bottom: 1px solid var(--wc-secondary); color: var(--wc-secondary); font: inherit; font-weight: 600; font-size: 0.86rem; padding: 0.5rem 0.25rem; cursor: pointer; }
.gn-frame { position: relative; z-index: 2; max-width: 860px; margin: 2.5rem auto 0; padding: 8px; border: 1px solid rgba(176,139,87,0.45); border-radius: 180px 180px var(--wc-radius) var(--wc-radius); }
.gn-frame img { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 172px 172px calc(var(--wc-radius) * 0.7) calc(var(--wc-radius) * 0.7); }
.gn-cd-bar { background: var(--wc-primary); color: #fff; padding: 2.25rem 0; }
.gn-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 600px; margin: 0 auto; }
.gn-cd strong { display: block; font-family: var(--wc-font-heading); font-size: 2.15rem; color: #f1e3c4; font-variant-numeric: tabular-nums; }
.gn-cd span { font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.8; }
.gn-sec { padding: var(--wc-space) 0; }
.gn-surface { background: var(--wc-surface); }
.gn-footer { border-top: 1px solid rgba(54,83,68,0.14); }
.gn-sec h2 { font-size: 2.05rem; font-weight: 400; color: var(--wc-primary); margin-bottom: 1.75rem; }
.gn-fam-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.gn-fam { padding: 2rem; background: var(--wc-bg); border: 1px solid rgba(176,139,87,0.3); border-radius: var(--wc-radius); }
.gn-fam span { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--wc-secondary); font-weight: 600; }
.gn-fam h3 { font-size: 1.5rem; font-weight: 400; color: var(--wc-primary); margin: 0.4rem 0; }
.gn-fam p { font-size: 0.92rem; color: var(--wc-muted); }
.gn-list { text-align: left; border-top: 1px solid rgba(54,83,68,0.18); }
.gn-row { display: grid; grid-template-columns: 160px 1fr; gap: 1.25rem; padding: 1.25rem 0; border-bottom: 1px solid rgba(54,83,68,0.14); }
.gn-row span { font-size: 0.84rem; color: var(--wc-secondary); font-weight: 600; }
.gn-row h3 { font-size: 1.25rem; font-weight: 400; }
.gn-row p { font-size: 0.92rem; color: var(--wc-muted); margin-top: 0.2rem; }
.gn-muted { color: var(--wc-muted); margin-bottom: 1rem; }
.gn-link { color: var(--wc-primary); font-weight: 600; text-decoration: none; border-bottom: 1px solid var(--wc-primary); }
.gn-faq-list { border-top: 1px solid rgba(54,83,68,0.18); text-align: left; }
.gn-faq { border-bottom: 1px solid rgba(54,83,68,0.14); padding: 1.1rem 0; }
.gn-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.12rem; }
.gn-plus { color: var(--wc-secondary); font-size: 1.3rem; transition: transform 0.22s ease; }
.gn-faq[open] .gn-plus { transform: rotate(45deg); }
.gn-ans { padding-top: 0.6rem; font-size: 0.93rem; color: var(--wc-muted); line-height: 1.7; }
.gn-form { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-top: 1rem; }
.gn-form input { flex: 1; min-width: 220px; padding: 0.8rem 1rem; border: 1px solid rgba(54,83,68,0.28); border-radius: var(--wc-radius); font: inherit; }
.gn-msg { width: 100%; font-size: 0.9rem; color: var(--wc-primary); min-height: 1.2em; }
.gn-foot { margin-top: 2rem; font-size: 0.84rem; color: var(--wc-muted); }
.gn-foot a { color: var(--wc-primary); text-decoration: none; }
@media (max-width: 680px) { .gn-row, .gn-fam-grid { grid-template-columns: 1fr; gap: 0.5rem; } .gn-cd { grid-template-columns: repeat(2, 1fr); } }
@media (prefers-reduced-motion: reduce) { .gn-in, .gn-rev, .gn-star-bg { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; } }
`,
  js: `
(function () {
  var cd = document.querySelector('[data-gn-cd]');
  if (cd) {
    var tgt = new Date(cd.getAttribute('data-gn-cd') + 'T00:00:00').getTime();
    function tick() {
      var d = Math.max(0, tgt - Date.now());
      var set = function (u, v) { var el = cd.querySelector('[data-u="' + u + '"]'); if (el) el.textContent = String(v).padStart(2, '0'); };
      set('d', Math.floor(d / 86400000)); set('h', Math.floor((d % 86400000) / 3600000));
      set('m', Math.floor((d % 3600000) / 60000)); set('s', Math.floor((d % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }
  var form = document.getElementById('gnForm');
  var msg = document.getElementById('gnMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="guest"]').value.trim();
      msg.textContent = 'JazakAllah Khair, ' + name + '! Your response is noted locally.';
      form.reset();
    });
  }
})();
`,
};
