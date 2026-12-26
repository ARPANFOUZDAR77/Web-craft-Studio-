import { WebsiteTemplate } from '../../types';
import { bool, formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

const CHANDELIER_MOTIF = `<svg viewBox="0 0 120 18" class="rb-motif" fill="none" aria-hidden="true">
  <line x1="0" y1="9" x2="46" y2="9" stroke="currentColor" stroke-width="0.8" opacity="0.6"/>
  <path d="M60 2 L66 9 L60 16 L54 9 Z" fill="currentColor"/>
  <circle cx="48" cy="9" r="1.8" fill="currentColor"/>
  <circle cx="72" cy="9" r="1.8" fill="currentColor"/>
  <line x1="74" y1="9" x2="120" y2="9" stroke="currentColor" stroke-width="0.8" opacity="0.6"/>
</svg>`;

const GOLDEN_DUST = `<div class="rb-sparks" aria-hidden="true">
  ${Array.from({ length: 22 })
    .map(
      (_, i) =>
        `<span class="rb-spark" style="--x:${(i * 4.7 + 2) % 96}%;--y:${(i * 17 + 6) % 92}%;--dur:${3.2 + (i % 5) * 0.9}s;--del:${(i * -0.42).toFixed(2)}s;--s:${(0.6 + (i % 4) * 0.25).toFixed(2)};"></span>`
    )
    .join('')}
</div>`;

export const bengaliRajbariRoyalTemplate: WebsiteTemplate = {
  manifest: {
    id: 'bengali-rajbari-royal-001',
    name: 'Rajbari Biye (Royal Bengali)',
    category: 'invitations',
    description:
      'A dramatic twilight North Kolkata Zamindari heritage wedding site with Ken Burns Rajbari courtyard, shimmering golden candlelight sparks, family lineage, ceremonies, Shahi Bhojon menu, gallery lightbox, FAQ, calendar export, and sparkle RSVP.',
    version: '2.0.0',
    addedAt: '2026-12-24',
    style: 'dark',
    layout: 'gallery-grid',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.bengaliRajbari,
    thumbnailPalette: { bg: '#1d0b10', surface: '#2b1218', primary: '#d4a24c', accent: '#f5e1b8', text: '#fbf4e6' },
    fields: [
      { name: 'invocation', label: 'Header Invocation', type: 'text', default: 'শুভ বিবাহ · Royal Heritage Edition', section: 'hero' },
      { name: 'bride_name', label: 'Bride Name', type: 'text', required: true, default: 'Sohini Sen', section: 'hero' },
      { name: 'groom_name', label: 'Groom Name', type: 'text', required: true, default: 'Arnab Roy Chowdhury', section: 'hero' },
      { name: 'hero_image', label: 'Rajbari Courtyard Photo', type: 'image', default: LOCAL_ASSETS.bengaliRajbari, section: 'hero' },
      { name: 'show_sparks', label: 'Enable Golden Candlelight Sparkle Animation', type: 'checkbox', default: true, section: 'hero' },
      { name: 'wedding_date', label: 'Royal Wedding Date', type: 'date', required: true, default: '2027-01-29', section: 'hero' },
      { name: 'invitation_note', label: 'Heritage Note', type: 'textarea', default: 'Under the illuminated arches of our ancestral thakur dalan, adorned with chandeliers and rajnigandha garlands, we invite you to join two days of timeless Bengali music, ritual, and royal celebration.', section: 'legacy' },
      { name: 'bride_family', label: 'Kone Pokkho Lineage', type: 'text', default: 'Daughter of Smt. Aparna & Sri Dipankar Sen · Ballygunge Place, Kolkata', section: 'families' },
      { name: 'groom_family', label: 'Bor Pokkho Lineage', type: 'text', default: 'Son of Smt. Maitreyee & Sri Siddhartha Roy Chowdhury · Sobhabazar, Kolkata', section: 'families' },
      {
        name: 'events',
        label: 'Ceremonies',
        type: 'repeatable',
        section: 'events',
        itemLabel: 'Ceremony',
        default: [
          { date: 'Jan 28 · Evening', title: 'Ashirwad & Shehnai Sandhya', venue: 'Verandah Hall · Classical Sitar & Dinner' },
          { date: 'Jan 29 · Morning', title: 'Gaye Holud & Shankhadhwani', venue: 'Inner Courtyard · Yellow Silk & Marigolds' },
          { date: 'Jan 29 · 7:00 PM', title: 'Bor Jatri & Subho Drishti', venue: 'Main Rajbari Gate · Dhol & Torchlight Procession' },
          { date: 'Jan 29 · 9:15 PM', title: 'Mala Bodol & Saat Paak', venue: 'Thakur Dalan Mandap · Sacred Agni & Vows' },
          { date: 'Jan 31 · 7:30 PM', title: 'Bou Bhat Darbar', venue: 'Marble Garden · Grand Feast & Reception' },
        ],
        itemFields: [
          { name: 'date', label: 'Date / Session', type: 'text', required: true },
          { name: 'title', label: 'Ceremony Name', type: 'text', required: true },
          { name: 'venue', label: 'Location / Note', type: 'text' },
        ],
      },
      {
        name: 'menu_highlights',
        label: 'Shahi Bhojon Menu',
        type: 'repeatable',
        section: 'feast',
        itemLabel: 'Dish',
        default: [
          { course: 'Preamble', item: 'Radhaballabhi & Hing Aloor Dum' },
          { course: 'Starter', item: 'Gandhoraj Chicken Fry & Crispy Mocha Chop' },
          { course: 'Heritage Main', item: 'Golda Chingri Malai Curry & Basanti Pulao' },
          { course: 'Royal Special', item: 'Slow-Cooked Kosha Mangsho & Bhetki Paturi' },
          { course: 'Mishti', item: 'Nolen Gur Sandesh, Baked Mihidana & Paan' },
        ],
        itemFields: [
          { name: 'course', label: 'Course', type: 'text', required: true },
          { name: 'item', label: 'Dish Name', type: 'text', required: true },
        ],
      },
      { name: 'venue_name', label: 'Rajbari / Venue', type: 'text', required: true, default: 'Sobhabazar Heritage Estate', section: 'venue' },
      { name: 'venue_address', label: 'Address', type: 'text', default: 'North Kolkata, West Bengal 700005', section: 'venue' },
      { name: 'stay_note', label: 'Royal Stay & Concierge', type: 'textarea', default: 'Heritage suites and chauffeured transfers from Netaji Subhas Chandra Bose Airport are arranged for outstation guests. Kindly share your itinerary while RSVPing.', section: 'venue' },
      { name: 'maps_url', label: 'Google Maps URL', type: 'url', default: 'https://maps.google.com', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'What is the suggested attire for the Rajbari evening?', a: 'Traditional silk sarees (Baluchari, Banarasi, Katan), Dhakai Jamdani, sherwanis, or bandhgalas complement the candlelit heritage courtyard.' },
          { q: 'Are evening shawls recommended?', a: 'Yes — late January nights in North Kolkata turn cool and breezy around 12°C–14°C.' },
          { q: 'Is valet parking available near the estate?', a: 'Valet service and vintage buggy shuttles operate from the main lane entrance beginning at 6:00 PM.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'contact_email', label: 'RSVP Email', type: 'email', default: 'roy.sen.biye@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Twilight Rajbari Hero', defaultEnabled: true },
      { id: 'legacy', label: 'Heritage Note & Countdown', optional: true, defaultEnabled: true },
      { id: 'families', label: 'Royal Families', optional: true, defaultEnabled: true },
      { id: 'events', label: 'Royal Ceremonies', defaultEnabled: true },
      { id: 'feast', label: 'Shahi Bhojon Menu', optional: true, defaultEnabled: true },
      { id: 'gallery', label: 'Courtyard Gallery', optional: true, defaultEnabled: true },
      { id: 'venue', label: 'Estate & Hospitality', defaultEnabled: true },
      { id: 'faq', label: 'Guest FAQ', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP & Footer', optional: true, defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'bengali-tradition', 'countdown', 'feast-menu', 'gallery-lightbox', 'faq-accordion', 'calendar-ics', 'rsvp-form'],
    defaultTheme: {
      primaryColor: '#d4a24c',
      secondaryColor: '#f5e1b8',
      backgroundColor: '#1d0b10',
      surfaceColor: '#2b1218',
      textColor: '#fbf4e6',
      mutedTextColor: '#cfbda7',
      buttonTextColor: '#1d0b10',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 4,
      sectionSpacing: 'relaxed',
    },
  },
  assets: [LOCAL_ASSETS.bengaliRajbari, LOCAL_ASSETS.bengaliAlpona, LOCAL_ASSETS.hinduDiya],
  renderHtml: (ctx) => {
    const bride = str(ctx.data.bride_name, 'Sohini');
    const groom = str(ctx.data.groom_name, 'Arnab');
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.bengaliRajbari);
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const events = list(ctx.data.events);
    const feast = list(ctx.data.menu_highlights);
    const faqs = list(ctx.data.faqs);
    const showSparks = bool(ctx.data.show_sparks, true);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'rb-hero')}>
        ${heroImg ? `<img class="rb-bg rb-zoom" src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(str(ctx.data.venue_name, 'Rajbari courtyard'))}" />` : ''}
        <div class="rb-scrim"></div>
        ${showSparks ? GOLDEN_DUST : ''}
        <nav class="rb-nav" aria-label="Section navigation">
          <a href="#families">Lineage</a>
          <a href="#events">Ceremonies</a>
          <a href="#feast">Bhojon</a>
          <a href="#venue">Estate</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <div class="rb-hero-in">
          <p class="rb-inv rb-fade" style="--d:0.1s">${ctx.escapeHtml(str(ctx.data.invocation))}</p>
          <h1 class="rb-fade" style="--d:0.25s">${ctx.escapeHtml(bride)} <span>&amp;</span> ${ctx.escapeHtml(groom)}</h1>
          <div class="rb-fade" style="--d:0.4s">${CHANDELIER_MOTIF}</div>
          <p class="rb-date rb-fade" style="--d:0.5s">${ctx.escapeHtml(dateLabel)} · ${ctx.escapeHtml(str(ctx.data.venue_name))}</p>
          <div class="rb-hero-btns rb-fade" style="--d:0.65s">
            <a href="#rsvp" class="rb-btn">Confirm Presence</a>
            ${rawDate ? `<button type="button" class="rb-btn-out" data-ics-title="${ctx.escapeAttr(`${bride} & ${groom} — Rajbari Biye`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">Save Date (.ics)</button>` : ''}
          </div>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('legacy')) {
      parts.push(`<section ${secAttr(ctx, 'legacy', 'rb-sec rb-surface')}>
        <div class="rb-narrow rb-rev">
          <p class="rb-quote">&ldquo;${ctx.escapeHtml(str(ctx.data.invitation_note))}&rdquo;</p>
          ${rawDate ? `<div class="rb-cd" data-rb-cd="${ctx.escapeAttr(rawDate)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>` : ''}
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('families')) {
      parts.push(`<section ${secAttr(ctx, 'families', 'rb-sec')}>
        <div class="rb-wrap rb-rev">
          <div class="rb-head"><h2>Royal Lineage</h2>${CHANDELIER_MOTIF}</div>
          <div class="rb-fam-grid">
            <div class="rb-fam-card"><span>Kone Pokkho</span><h3>${ctx.escapeHtml(bride)}</h3><p>${ctx.escapeHtml(str(ctx.data.bride_family))}</p></div>
            <div class="rb-fam-card"><span>Bor Pokkho</span><h3>${ctx.escapeHtml(groom)}</h3><p>${ctx.escapeHtml(str(ctx.data.groom_family))}</p></div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('events') && events.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'events', 'rb-sec rb-surface')}>
        <div class="rb-wrap">
          <div class="rb-head rb-rev"><h2>Royal Ceremonies</h2>${CHANDELIER_MOTIF}</div>
          <div class="rb-ev-grid">
            ${events
              .map(
                (ev, i) => `<article class="rb-card rb-rev" style="--st:${(i * 0.08).toFixed(2)}s">
              <span>${ctx.escapeHtml(ev.date)}</span>
              <h3>${ctx.escapeHtml(ev.title)}</h3>
              <p>${ctx.escapeHtml(ev.venue)}</p>
            </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('feast') && feast.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'feast', 'rb-sec')}>
        <div class="rb-narrow rb-rev">
          <div class="rb-head"><h2>Shahi Bhojon</h2>${CHANDELIER_MOTIF}</div>
          <div class="rb-menu">
            ${feast.map((f) => `<div class="rb-dish"><span>${ctx.escapeHtml(f.course)}</span><strong>${ctx.escapeHtml(f.item)}</strong></div>`).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('gallery')) {
      const photos = [
        { src: heroImg, cap: 'Twilight Thakur Dalan' },
        { src: LOCAL_ASSETS.bengaliAlpona, cap: 'Alpana & Shankha Details' },
        { src: LOCAL_ASSETS.hinduDiya, cap: 'Candlelit Courtyard' },
      ];
      parts.push(`<section ${secAttr(ctx, 'gallery', 'rb-sec rb-surface')}>
        <div class="rb-wrap">
          <div class="rb-head rb-rev"><h2>Estate Glimpses</h2>${CHANDELIER_MOTIF}</div>
          <div class="rb-gal">
            ${photos
              .map(
                (p, i) => `<figure class="rb-gal-item rb-rev" style="--st:${(i * 0.08).toFixed(2)}s">
              <div><img data-lightbox src="${ctx.escapeAttr(p.src)}" alt="${ctx.escapeAttr(p.cap)}" /></div>
              <figcaption>${ctx.escapeHtml(p.cap)}</figcaption>
            </figure>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('venue')) {
      parts.push(`<section ${secAttr(ctx, 'venue', 'rb-sec rb-center')}>
        <div class="rb-narrow rb-rev">
          <h2>${ctx.escapeHtml(str(ctx.data.venue_name))}</h2>
          <p class="rb-muted">${ctx.escapeHtml(str(ctx.data.venue_address))}</p>
          ${ctx.data.stay_note ? `<p class="rb-stay">${ctx.escapeHtml(ctx.data.stay_note)}</p>` : ''}
          ${ctx.data.maps_url ? `<a class="rb-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">View Courtyard Directions &rarr;</a>` : ''}
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'rb-sec rb-surface')}>
        <div class="rb-narrow">
          <div class="rb-head rb-rev"><h2>Guest Notes</h2>${CHANDELIER_MOTIF}</div>
          <div class="rb-faq-list">
            ${faqs
              .map(
                (f, i) => `<details class="rb-faq rb-rev" style="--st:${(i * 0.06).toFixed(2)}s" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(f.q)}</span><span class="rb-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body rb-ans">${ctx.escapeHtml(f.a)}</div>
            </details>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rsvp')) {
      parts.push(`<footer ${secAttr(ctx, 'rsvp', 'rb-sec rb-footer')}>
        <div class="rb-narrow rb-rev">
          <div class="rb-head"><h2>Kindly Respond</h2>${CHANDELIER_MOTIF}</div>
          <form class="rb-form" id="rbForm">
            <input type="text" name="guest" required placeholder="Your name or family" />
            <button type="submit" class="rb-btn">Accept Invitation</button>
            <p class="rb-msg" id="rbMsg" aria-live="polite"></p>
          </form>
          <p class="rb-copy">${ctx.escapeHtml(bride)} &amp; ${ctx.escapeHtml(groom)} · <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a></p>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
@keyframes rbFade { from { opacity: 0; transform: translate3d(0, 20px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
@keyframes rbKenBurns { from { transform: scale(1.0); } to { transform: scale(1.09); } }
@keyframes rbTwinkle {
  0%, 100% { opacity: 0.15; transform: translate3d(0, 0, 0) scale(var(--s)); }
  50% { opacity: 0.92; transform: translate3d(0, -16px, 0) scale(calc(var(--s) * 1.4)); }
}
@keyframes rbBurst {
  0% { transform: translate3d(0,0,0) scale(1); opacity: 1; }
  100% { transform: translate3d(var(--bx), var(--by), 0) scale(0.3); opacity: 0; }
}
.rb-fade { opacity: 0; animation: rbFade 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: var(--d, 0s); }
.rb-rev { opacity: 0; transform: translate3d(0, 24px, 0); transition: opacity 0.75s ease, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: var(--st, 0s); }
.rb-rev.vis, .rb-rev.is-visible, .rb-rev.wc-in-view { opacity: 1; transform: translate3d(0, 0, 0); }
.rb-hero { position: relative; min-height: 88vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; overflow: hidden; padding: 1.5rem 1.5rem 4rem; }
.rb-nav { position: absolute; top: 0; left: 0; right: 0; z-index: 3; display: flex; justify-content: center; gap: 1.6rem; flex-wrap: wrap; padding: 1.25rem 1rem; font-size: 0.74rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(251,244,230,0.82); }
.rb-nav a { text-decoration: none; border-bottom: 1px solid transparent; padding-bottom: 2px; transition: color 0.2s, border-color 0.2s; }
.rb-nav a:hover { color: var(--wc-primary); border-color: var(--wc-primary); }
.rb-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.rb-zoom { animation: rbKenBurns 22s ease-in-out infinite alternate; }
.rb-scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgba(29,11,16,0.94) 0%, rgba(29,11,16,0.45) 50%, rgba(29,11,16,0.74) 100%); }
.rb-sparks { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
.rb-spark { position: absolute; left: var(--x); top: var(--y); width: 4px; height: 4px; border-radius: 50%; background: #fde68a; box-shadow: 0 0 8px 2px rgba(212,162,76,0.7); opacity: 0.3; animation: rbTwinkle var(--dur) ease-in-out infinite; animation-delay: var(--del); }
.rb-hero-in { position: relative; z-index: 2; max-width: 820px; margin-top: 2rem; }
.rb-inv { font-size: 0.88rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-primary); font-weight: 600; margin-bottom: 1.25rem; }
.rb-hero h1 { font-size: clamp(2.5rem, 6vw, 4.8rem); font-weight: 400; color: #fffbf2; line-height: 1.1; }
.rb-hero h1 span { color: var(--wc-primary); font-style: italic; font-weight: 400; }
.rb-motif { width: 130px; height: 18px; color: var(--wc-primary); margin: 1.15rem auto; display: block; }
.rb-date { color: rgba(251,244,230,0.88); font-size: 1rem; margin-bottom: 2rem; }
.rb-hero-btns { display: flex; justify-content: center; gap: 0.9rem; flex-wrap: wrap; }
.rb-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); border: none; padding: 0.9rem 2.2rem; border-radius: var(--wc-radius); font-weight: 600; text-decoration: none; cursor: pointer; letter-spacing: 0.04em; transition: transform 0.2s, opacity 0.2s; }
.rb-btn:hover { transform: translateY(-2px); opacity: 0.92; }
.rb-btn-out { background: transparent; color: #fbf4e6; border: 1px solid rgba(212,162,76,0.6); padding: 0.9rem 1.7rem; border-radius: var(--wc-radius); font: inherit; font-weight: 500; cursor: pointer; transition: transform 0.2s; }
.rb-btn-out:hover { transform: translateY(-2px); }
.rb-wrap { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
.rb-narrow { max-width: 720px; margin: 0 auto; padding: 0 1.5rem; text-align: center; }
.rb-sec { padding: var(--wc-space) 0; }
.rb-surface { background: var(--wc-surface); }
.rb-footer { background: #14070b; border-top: 1px solid rgba(212,162,76,0.22); }
.rb-center { text-align: center; }
.rb-head { text-align: center; margin-bottom: 2.25rem; }
.rb-sec h2 { font-size: clamp(1.9rem, 3.8vw, 2.7rem); font-weight: 400; color: var(--wc-primary); }
.rb-quote { font-family: var(--wc-font-heading); font-size: clamp(1.2rem, 2.4vw, 1.55rem); line-height: 1.65; color: var(--wc-text); margin-bottom: 2.5rem; }
.rb-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 580px; margin: 0 auto; }
.rb-cd div { padding: 1rem 0.5rem; border: 1px solid rgba(212,162,76,0.35); border-radius: var(--wc-radius); background: rgba(0,0,0,0.22); }
.rb-cd strong { display: block; font-family: var(--wc-font-heading); font-size: 2.1rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.rb-cd span { font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-muted); }
.rb-fam-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.75rem; max-width: 820px; margin: 0 auto; text-align: center; }
.rb-fam-card { padding: 2rem; border: 1px solid rgba(212,162,76,0.28); border-radius: var(--wc-radius); background: var(--wc-surface); }
.rb-fam-card span { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-primary); font-weight: 600; }
.rb-fam-card h3 { font-size: 1.6rem; font-weight: 400; margin: 0.5rem 0; }
.rb-fam-card p { font-size: 0.93rem; color: var(--wc-muted); }
.rb-ev-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; }
.rb-card { background: var(--wc-bg); border: 1px solid rgba(212,162,76,0.28); border-radius: var(--wc-radius); padding: 1.85rem; transition: transform 0.25s ease, border-color 0.25s ease; }
.rb-card:hover { transform: translateY(-4px); border-color: var(--wc-primary); }
.rb-card span { display: block; font-size: 0.78rem; color: var(--wc-primary); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.55rem; }
.rb-card h3 { font-size: 1.38rem; font-weight: 400; color: var(--wc-text); margin-bottom: 0.5rem; }
.rb-card p { font-size: 0.92rem; color: var(--wc-muted); }
.rb-menu { border-top: 1px solid rgba(212,162,76,0.3); text-align: left; }
.rb-dish { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding: 1.15rem 0; border-bottom: 1px solid rgba(212,162,76,0.18); }
.rb-dish span { font-size: 0.82rem; color: var(--wc-primary); text-transform: uppercase; letter-spacing: 0.08em; }
.rb-dish strong { font-family: var(--wc-font-heading); font-weight: 400; font-size: 1.15rem; color: var(--wc-text); text-align: right; }
.rb-gal { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.rb-gal-item { margin: 0; }
.rb-gal-item div { overflow: hidden; border: 1px solid rgba(212,162,76,0.3); border-radius: var(--wc-radius); aspect-ratio: 4/3; }
.rb-gal-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.rb-gal-item:hover img { transform: scale(1.06); }
.rb-gal-item figcaption { text-align: center; font-size: 0.84rem; color: var(--wc-muted); margin-top: 0.6rem; font-style: italic; }
.rb-muted { color: var(--wc-muted); margin: 0.65rem 0 1rem; }
.rb-stay { color: var(--wc-text); font-size: 0.96rem; opacity: 0.88; max-width: 56ch; margin: 0 auto 1.4rem; }
.rb-link { color: var(--wc-primary); text-decoration: none; border-bottom: 1px solid var(--wc-primary); padding-bottom: 2px; font-weight: 500; }
.rb-faq-list { border-top: 1px solid rgba(212,162,76,0.28); text-align: left; }
.rb-faq { border-bottom: 1px solid rgba(212,162,76,0.18); padding: 1.1rem 0; }
.rb-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.14rem; color: var(--wc-text); }
.rb-plus { color: var(--wc-primary); font-size: 1.3rem; transition: transform 0.22s ease; }
.rb-faq[open] .rb-plus { transform: rotate(45deg); }
.rb-ans { padding-top: 0.65rem; font-size: 0.93rem; color: var(--wc-muted); line-height: 1.7; }
.rb-form { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-top: 1.5rem; }
.rb-form input { flex: 1; min-width: 220px; padding: 0.85rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(212,162,76,0.45); background: rgba(255,255,255,0.06); color: #fbf4e6; font: inherit; }
.rb-msg { width: 100%; color: var(--wc-primary); font-size: 0.9rem; min-height: 1.2em; }
.rb-copy { margin-top: 2rem; font-size: 0.82rem; color: var(--wc-muted); }
.rb-copy a { color: var(--wc-primary); text-decoration: none; }
.rb-burst { position: fixed; width: 6px; height: 6px; border-radius: 50%; background: #fde68a; box-shadow: 0 0 8px #d4a24c; pointer-events: none; z-index: 60; animation: rbBurst 1.15s ease-out forwards; }
@media (max-width: 780px) {
  .rb-fam-grid, .rb-gal { grid-template-columns: 1fr; }
  .rb-cd { grid-template-columns: repeat(2, 1fr); }
  .rb-dish { flex-direction: column; gap: 0.25rem; }
  .rb-dish strong { text-align: left; }
}
@media (prefers-reduced-motion: reduce) {
  .rb-fade, .rb-rev, .rb-zoom, .rb-spark { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
  .rb-sparks { display: none; }
}
`,
  js: `
(function () {
  var pr = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cd = document.querySelector('[data-rb-cd]');
  if (cd) {
    var tgt = new Date(cd.getAttribute('data-rb-cd') + 'T00:00:00').getTime();
    function tick() {
      var d = Math.max(0, tgt - Date.now());
      var set = function (u, v) { var el = cd.querySelector('[data-u="' + u + '"]'); if (el) el.textContent = String(v).padStart(2, '0'); };
      set('d', Math.floor(d / 86400000));
      set('h', Math.floor((d % 86400000) / 3600000));
      set('m', Math.floor((d % 3600000) / 60000));
      set('s', Math.floor((d % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }
  var form = document.getElementById('rbForm');
  var msg = document.getElementById('rbMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="guest"]').value.trim();
      var btn = form.querySelector('button[type="submit"]');
      if (!pr && btn) {
        var r = btn.getBoundingClientRect();
        for (var i = 0; i < 20; i++) {
          var s = document.createElement('span');
          s.className = 'rb-burst';
          var a = (Math.PI * 2 * i) / 20;
          s.style.left = (r.left + r.width / 2) + 'px';
          s.style.top = (r.top + r.height / 2) + 'px';
          s.style.setProperty('--bx', Math.cos(a) * (70 + Math.random() * 110) + 'px');
          s.style.setProperty('--by', Math.sin(a) * (70 + Math.random() * 110) + 'px');
          document.body.appendChild(s);
          (function (n) { setTimeout(function () { n.remove(); }, 1200); })(s);
        }
      }
      msg.textContent = 'Shubho Ashirwad, ' + name + '. Your RSVP has been recorded locally.';
      form.reset();
    });
  }
})();
`,
};
