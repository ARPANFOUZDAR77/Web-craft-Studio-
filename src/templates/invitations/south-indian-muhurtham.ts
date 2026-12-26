import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

const LAMP_SVG = `<svg class="si-lamp" viewBox="0 0 28 48" fill="none" aria-hidden="true">
  <path class="si-flame" d="M14 2 C17.5 7 18.5 11 14 14 C9.5 11 10.5 7 14 2 Z" fill="#f59e0b"/>
  <path d="M5 16 H23 L19 22 H9 L5 16 Z" fill="currentColor"/>
  <rect x="12.5" y="22" width="3" height="16" fill="currentColor"/>
  <ellipse cx="14" cy="40" rx="8" ry="3" fill="currentColor"/>
</svg>`;

export const southIndianMuhurthamTemplate: WebsiteTemplate = {
  manifest: {
    id: 'south-indian-muhurtham-001',
    name: 'Temple Muhurtham (South Indian)',
    category: 'invitations',
    description:
      'A long-form South Indian temple wedding website inspired by Kanjeevaram emerald & gold silk, animated Kuthuvilakku lamp glow, family blessings, Sadhya menu highlights, guest FAQ, calendar export, and RSVP celebration.',
    version: '2.0.0',
    addedAt: '2026-12-24',
    style: 'classic',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.southTemple,
    thumbnailPalette: { bg: '#faf8f2', surface: '#eef3ee', primary: '#0f4c45', accent: '#c98a12', text: '#172825' },
    fields: [
      { name: 'invocation', label: 'Auspicious Invocation', type: 'text', default: 'Sri Gurubhyo Namah · Shubha Muhurtham', section: 'hero' },
      { name: 'bride_name', label: 'Bride Name', type: 'text', required: true, default: 'Kavya Krishnan', section: 'hero' },
      { name: 'groom_name', label: 'Groom Name', type: 'text', required: true, default: 'Karthik Subramanian', section: 'hero' },
      { name: 'hero_image', label: 'Temple Mandap Photo', type: 'image', default: LOCAL_ASSETS.southTemple, section: 'hero' },
      { name: 'wedding_date', label: 'Muhurtham Date', type: 'date', required: true, default: '2027-03-18', section: 'hero' },
      { name: 'muhurtham_time', label: 'Muhurtham Window', type: 'text', default: '9:15 AM – 10:30 AM · Vrishabha Lagnam', section: 'venue' },
      { name: 'blessings', label: 'Family Blessing Line', type: 'textarea', default: 'With the divine grace of elders and loved ones, our families cordially invite you to grace the wedding ceremony, Carnatic recitals, and traditional banana-leaf Sadhya.', section: 'hero' },
      { name: 'bride_family', label: 'Bride’s Parents', type: 'text', default: 'Daughter of Smt. Lakshmi & Sri R. Krishnan, Mylapore, Chennai', section: 'families' },
      { name: 'groom_family', label: 'Groom’s Parents', type: 'text', default: 'Son of Smt. Meenakshi & Sri S. Subramanian, Indiranagar, Bengaluru', section: 'families' },
      {
        name: 'events',
        label: 'Ceremonies',
        type: 'repeatable',
        section: 'events',
        itemLabel: 'Ceremony',
        default: [
          { time: 'Mar 17 · 6:00 PM', title: 'Nichayathartham & Nalangu', detail: 'Engagement blessing, silk saree exchange & evening classical music.' },
          { time: 'Mar 18 · 7:30 AM', title: 'Kashi Yatra & Oonjal', detail: 'Playful umbrella procession followed by swing blessing songs.' },
          { time: 'Mar 18 · 9:15 AM', title: 'Muhurtham & Mangalya Dharanam', detail: 'Sacred tying of the thaali accompanied by nadaswaram & thavil.' },
          { time: 'Mar 18 · 11:30 AM', title: 'Traditional Sadhya Feast', detail: '24-dish festive meal served on fresh banana leaves.' },
        ],
        itemFields: [
          { name: 'time', label: 'Date & Time', type: 'text', required: true },
          { name: 'title', label: 'Ceremony', type: 'text', required: true },
          { name: 'detail', label: 'Details', type: 'textarea' },
        ],
      },
      { name: 'sadhya_note', label: 'Sadhya & Attire Highlights', type: 'textarea', default: 'Expect freshly steamed banana-leaf dishes including Avial, Sambar, Paruppu Payasam, and Filter Kaapi. Kanjeevaram silk sarees and crisp Veshti/Angavastram are warmly welcomed.', section: 'sadhya' },
      { name: 'venue_name', label: 'Mandapam / Temple Hall', type: 'text', required: true, default: 'Sri Padmavathi Heritage Mandapam', section: 'venue' },
      { name: 'venue_address', label: 'Address', type: 'text', default: 'Mylapore, Chennai, Tamil Nadu 600004', section: 'venue' },
      { name: 'maps_url', label: 'Google Maps Link', type: 'url', default: 'https://maps.google.com', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest Notes & FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'When should guests arrive for the Muhurtham?', a: 'Morning tiffin and filter coffee begin at 7:00 AM. Guests are encouraged to take their seats by 8:45 AM for the Vrishabha Lagnam Muhurtham.' },
          { q: 'Is the hall air-conditioned with senior-friendly seating?', a: 'Yes — the mandapam features full climate control, lift access, and dedicated front-row seating for elders.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'contact_email', label: 'RSVP Email', type: 'email', default: 'kavya.karthik@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Temple Hero', defaultEnabled: true },
      { id: 'countdown', label: 'Muhurtham Countdown', optional: true, defaultEnabled: true },
      { id: 'families', label: 'Two Families Unite', optional: true, defaultEnabled: true },
      { id: 'events', label: 'Ceremony Schedule', defaultEnabled: true },
      { id: 'sadhya', label: 'Sadhya & Silk Notes', optional: true, defaultEnabled: true },
      { id: 'venue', label: 'Venue & Muhurtham', defaultEnabled: true },
      { id: 'faq', label: 'Guest FAQ', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP & Footer', optional: true, defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'countdown', 'faq-accordion', 'calendar-ics', 'rsvp-form', 'maps-link'],
    defaultTheme: {
      primaryColor: '#0f4c45',
      secondaryColor: '#c98a12',
      backgroundColor: '#faf8f2',
      surfaceColor: '#edf3ee',
      textColor: '#172825',
      mutedTextColor: '#4c625e',
      buttonTextColor: '#fffdf7',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.southTemple, LOCAL_ASSETS.hinduDiya],
  renderHtml: (ctx) => {
    const bride = str(ctx.data.bride_name, 'Kavya');
    const groom = str(ctx.data.groom_name, 'Karthik');
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.southTemple);
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const events = list(ctx.data.events);
    const faqs = list(ctx.data.faqs);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'si-hero')}>
        <div class="si-zari-bar" aria-hidden="true"></div>
        <nav class="si-nav" aria-label="Section links">
          <a href="#families">Families</a>
          <a href="#events">Ceremonies</a>
          <a href="#sadhya">Sadhya</a>
          <a href="#venue">Venue</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <div class="si-wrap si-grid">
          <div class="si-in" style="--d:0.08s">
            <div class="si-inv">${LAMP_SVG}<span>${ctx.escapeHtml(str(ctx.data.invocation))}</span></div>
            <h1>${ctx.escapeHtml(bride)} <em>&amp;</em> ${ctx.escapeHtml(groom)}</h1>
            <p class="si-date">${ctx.escapeHtml(dateLabel)} · ${ctx.escapeHtml(str(ctx.data.muhurtham_time))}</p>
            <p class="si-desc">${ctx.escapeHtml(str(ctx.data.blessings))}</p>
            <div class="si-btns">
              <a href="#rsvp" class="si-btn">Kindly RSVP</a>
              ${rawDate ? `<button type="button" class="si-btn-out" data-ics-title="${ctx.escapeAttr(`${bride} & ${groom} — Muhurtham`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">Save Date (.ics)</button>` : ''}
            </div>
          </div>
          ${heroImg ? `<div class="si-media si-in" style="--d:0.28s"><img data-lightbox src="${ctx.escapeAttr(heroImg)}" alt="South Indian temple wedding mandap" /></div>` : ''}
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('countdown') && rawDate) {
      parts.push(`<section ${secAttr(ctx, 'countdown', 'si-cd-sec')}>
        <div class="si-wrap si-rev">
          <div class="si-cd" data-si-cd="${ctx.escapeAttr(rawDate)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('families')) {
      parts.push(`<section ${secAttr(ctx, 'families', 'si-sec si-surface')}>
        <div class="si-wrap si-rev">
          <h2>With the Blessings of Our Families</h2>
          <div class="si-fam-grid">
            <div class="si-fam-card"><span>Bride&rsquo;s Family</span><h3>${ctx.escapeHtml(bride)}</h3><p>${ctx.escapeHtml(str(ctx.data.bride_family))}</p></div>
            <div class="si-fam-card"><span>Groom&rsquo;s Family</span><h3>${ctx.escapeHtml(groom)}</h3><p>${ctx.escapeHtml(str(ctx.data.groom_family))}</p></div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('events') && events.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'events', 'si-sec')}>
        <div class="si-wrap">
          <h2 class="si-rev">Ceremony Schedule</h2>
          <div class="si-ev-grid">
            ${events
              .map(
                (ev, i) => `<article class="si-card si-rev" style="--st:${(i * 0.08).toFixed(2)}s">
              <span>${ctx.escapeHtml(ev.time)}</span>
              <h3>${ctx.escapeHtml(ev.title)}</h3>
              <p>${ctx.escapeHtml(ev.detail)}</p>
            </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('sadhya')) {
      parts.push(`<section ${secAttr(ctx, 'sadhya', 'si-sec si-surface')}>
        <div class="si-narrow si-rev">
          <div class="si-sadhya-box">
            <span>Feast &amp; Silk Etiquette</span>
            <h2>Banana-Leaf Sadhya &amp; Attire</h2>
            <p>${ctx.escapeHtml(str(ctx.data.sadhya_note))}</p>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('venue')) {
      parts.push(`<section ${secAttr(ctx, 'venue', 'si-sec')}>
        <div class="si-narrow si-rev">
          <h2>${ctx.escapeHtml(str(ctx.data.venue_name))}</h2>
          <p class="si-addr">${ctx.escapeHtml(str(ctx.data.venue_address))}</p>
          <p class="si-muh">${ctx.escapeHtml(str(ctx.data.muhurtham_time))}</p>
          ${ctx.data.maps_url ? `<a class="si-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">Open Google Maps &rarr;</a>` : ''}
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'si-sec si-surface')}>
        <div class="si-narrow">
          <h2 class="si-rev">Guest Guide</h2>
          <div class="si-faq-list">
            ${faqs
              .map(
                (f, i) => `<details class="si-faq si-rev" style="--st:${(i * 0.06).toFixed(2)}s" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(f.q)}</span><span class="si-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body si-ans">${ctx.escapeHtml(f.a)}</div>
            </details>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rsvp')) {
      parts.push(`<footer ${secAttr(ctx, 'rsvp', 'si-sec si-footer')}>
        <div class="si-narrow si-rev">
          <h2>Send Your Wishes</h2>
          <form class="si-form" id="siForm">
            <input type="text" required name="guest" placeholder="Your name or family" />
            <button type="submit" class="si-btn">Confirm Attendance</button>
            <p class="si-msg" id="siMsg" aria-live="polite"></p>
          </form>
          <p class="si-foot">${ctx.escapeHtml(bride)} &amp; ${ctx.escapeHtml(groom)} · <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a></p>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
@keyframes siRise { from { opacity: 0; transform: translate3d(0, 22px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
@keyframes siFlame { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.1); opacity: 0.85; } }
.si-in { opacity: 0; animation: siRise 0.85s cubic-bezier(0.16,1,0.3,1) forwards; animation-delay: var(--d, 0s); }
.si-rev { opacity: 0; transform: translate3d(0, 22px, 0); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--st, 0s); }
.si-rev.vis, .si-rev.is-visible, .si-rev.wc-in-view { opacity: 1; transform: translate3d(0, 0, 0); }
.si-zari-bar { height: 8px; background: linear-gradient(90deg, var(--wc-primary), var(--wc-secondary), var(--wc-primary)); }
.si-nav { display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap; padding: 1.15rem 1rem 0; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-muted); }
.si-nav a { text-decoration: none; border-bottom: 1px solid transparent; padding-bottom: 2px; }
.si-nav a:hover { color: var(--wc-primary); border-color: var(--wc-secondary); }
.si-wrap { max-width: 1120px; margin: 0 auto; padding: 0 1.5rem; }
.si-narrow { max-width: 680px; margin: 0 auto; padding: 0 1.5rem; text-align: center; }
.si-hero { padding-bottom: var(--wc-space); }
.si-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: 3rem; align-items: center; padding-top: calc(var(--wc-space) * 0.7); }
.si-inv { display: inline-flex; align-items: center; gap: 0.55rem; color: var(--wc-secondary); font-size: 0.86rem; font-weight: 600; margin-bottom: 1rem; }
.si-lamp { width: 20px; height: 34px; color: var(--wc-secondary); }
.si-flame { transform-origin: 14px 12px; animation: siFlame 1.7s ease-in-out infinite; }
.si-hero h1 { font-size: clamp(2.3rem, 4.8vw, 3.8rem); font-weight: 400; color: var(--wc-primary); margin-bottom: 0.85rem; }
.si-hero h1 em { color: var(--wc-secondary); font-style: italic; }
.si-date { font-size: 0.88rem; font-weight: 600; color: var(--wc-secondary); margin-bottom: 1rem; }
.si-desc { color: var(--wc-muted); font-size: 1.02rem; margin-bottom: 1.85rem; }
.si-btns { display: flex; align-items: center; gap: 0.85rem; flex-wrap: wrap; }
.si-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.85rem; border: none; border-radius: var(--wc-radius); font-weight: 500; text-decoration: none; cursor: pointer; transition: transform 0.2s; }
.si-btn:hover { transform: translateY(-2px); }
.si-btn-out { background: transparent; border: none; border-bottom: 1px solid var(--wc-secondary); color: var(--wc-secondary); font: inherit; font-weight: 600; font-size: 0.88rem; padding: 0.5rem 0.2rem; cursor: pointer; }
.si-media { padding: 8px; border: 1.5px solid var(--wc-secondary); border-radius: var(--wc-radius); }
.si-media img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: calc(var(--wc-radius) * 0.6); }
.si-cd-sec { background: var(--wc-primary); color: #fffdf7; padding: 2.25rem 0; }
.si-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 640px; margin: 0 auto; text-align: center; }
.si-cd strong { display: block; font-family: var(--wc-font-heading); font-size: 2.2rem; color: #fde68a; font-variant-numeric: tabular-nums; }
.si-cd span { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.82; }
.si-sec { padding: var(--wc-space) 0; }
.si-surface { background: var(--wc-surface); }
.si-footer { border-top: 1px solid rgba(15,76,69,0.16); }
.si-sec h2 { font-size: 2.1rem; font-weight: 400; color: var(--wc-primary); text-align: center; margin-bottom: 2rem; }
.si-fam-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.75rem; max-width: 820px; margin: 0 auto; text-align: center; }
.si-fam-card { padding: 2rem; background: var(--wc-bg); border: 1px solid rgba(201,138,18,0.3); border-radius: var(--wc-radius); }
.si-fam-card span { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--wc-secondary); font-weight: 600; }
.si-fam-card h3 { font-size: 1.5rem; font-weight: 400; color: var(--wc-primary); margin: 0.45rem 0; }
.si-fam-card p { font-size: 0.92rem; color: var(--wc-muted); }
.si-ev-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.si-card { border: 1px solid rgba(15,76,69,0.2); border-radius: var(--wc-radius); padding: 1.75rem; background: var(--wc-surface); transition: transform 0.25s ease; }
.si-card:hover { transform: translateY(-4px); }
.si-card span { font-size: 0.78rem; color: var(--wc-secondary); font-weight: 600; }
.si-card h3 { font-size: 1.35rem; font-weight: 400; margin: 0.4rem 0 0.5rem; }
.si-card p { font-size: 0.93rem; color: var(--wc-muted); }
.si-sadhya-box { padding: 2.5rem 2rem; border: 1px solid rgba(201,138,18,0.4); background: var(--wc-bg); border-radius: var(--wc-radius); }
.si-sadhya-box span { font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--wc-secondary); font-weight: 600; }
.si-sadhya-box h2 { margin: 0.5rem 0 1rem; }
.si-sadhya-box p { font-size: 0.98rem; color: var(--wc-muted); line-height: 1.75; }
.si-addr { font-size: 1.04rem; margin-bottom: 0.5rem; }
.si-muh { font-size: 0.92rem; color: var(--wc-secondary); font-weight: 600; margin-bottom: 1.25rem; }
.si-link { color: var(--wc-primary); font-weight: 600; text-decoration: none; border-bottom: 1px solid var(--wc-primary); }
.si-faq-list { border-top: 1px solid rgba(15,76,69,0.2); text-align: left; }
.si-faq { border-bottom: 1px solid rgba(15,76,69,0.14); padding: 1.1rem 0; }
.si-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.12rem; }
.si-plus { color: var(--wc-secondary); font-size: 1.3rem; transition: transform 0.22s ease; }
.si-faq[open] .si-plus { transform: rotate(45deg); }
.si-ans { padding-top: 0.65rem; font-size: 0.93rem; color: var(--wc-muted); line-height: 1.7; }
.si-form { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-top: 1.25rem; }
.si-form input { flex: 1; min-width: 220px; padding: 0.8rem 1rem; border: 1px solid rgba(15,76,69,0.28); border-radius: var(--wc-radius); font: inherit; }
.si-msg { width: 100%; font-size: 0.9rem; color: var(--wc-primary); min-height: 1.2em; }
.si-foot { margin-top: 2rem; font-size: 0.84rem; color: var(--wc-muted); }
.si-foot a { color: var(--wc-primary); text-decoration: none; }
@media (max-width: 760px) { .si-grid, .si-fam-grid, .si-ev-grid { grid-template-columns: 1fr; } .si-cd { grid-template-columns: repeat(2, 1fr); } }
@media (prefers-reduced-motion: reduce) { .si-in, .si-rev, .si-flame { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; } }
`,
  js: `
(function () {
  var cd = document.querySelector('[data-si-cd]');
  if (cd) {
    var tgt = new Date(cd.getAttribute('data-si-cd') + 'T00:00:00').getTime();
    function tick() {
      var d = Math.max(0, tgt - Date.now());
      var set = function (u, v) { var el = cd.querySelector('[data-u="' + u + '"]'); if (el) el.textContent = String(v).padStart(2, '0'); };
      set('d', Math.floor(d / 86400000)); set('h', Math.floor((d % 86400000) / 3600000));
      set('m', Math.floor((d % 3600000) / 60000)); set('s', Math.floor((d % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }
  var form = document.getElementById('siForm');
  var msg = document.getElementById('siMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="guest"]').value.trim();
      msg.textContent = 'Vanakkam & thank you, ' + name + '! Your attendance is saved locally.';
      form.reset();
    });
  }
})();
`,
};
