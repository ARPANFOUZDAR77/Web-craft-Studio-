import { WebsiteTemplate } from '../../types';
import { bool, formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

const ALPANA_SVG = `<svg class="bb-alpana" viewBox="0 0 220 220" fill="none" aria-hidden="true">
  <g stroke="currentColor" stroke-width="1.2">
    <circle cx="110" cy="110" r="102" stroke-dasharray="4 4" opacity="0.55"/>
    <circle cx="110" cy="110" r="88" opacity="0.72"/>
    <circle cx="110" cy="110" r="56" opacity="0.6"/>
    <circle cx="110" cy="110" r="24" opacity="0.8"/>
    <path d="M110 10 C128 40 128 60 110 78 C92 60 92 40 110 10 Z" opacity="0.75"/>
    <path d="M110 210 C128 180 128 160 110 142 C92 160 92 180 110 210 Z" opacity="0.75"/>
    <path d="M10 110 C40 92 60 92 78 110 C60 128 40 128 10 110 Z" opacity="0.75"/>
    <path d="M210 110 C180 92 160 92 142 110 C160 128 180 128 210 110 Z" opacity="0.75"/>
    <path d="M39 39 C68 50 82 64 82 82 C64 82 50 68 39 39 Z" opacity="0.65"/>
    <path d="M181 39 C170 68 156 82 138 82 C138 64 152 50 181 39 Z" opacity="0.65"/>
    <path d="M39 181 C50 152 64 138 82 138 C82 156 68 170 39 181 Z" opacity="0.65"/>
    <path d="M181 181 C152 170 138 156 138 138 C156 138 170 152 181 181 Z" opacity="0.65"/>
    <circle cx="110" cy="110" r="8" fill="currentColor" opacity="0.75"/>
    <circle cx="110" cy="24" r="3" fill="currentColor"/>
    <circle cx="110" cy="196" r="3" fill="currentColor"/>
    <circle cx="24" cy="110" r="3" fill="currentColor"/>
    <circle cx="196" cy="110" r="3" fill="currentColor"/>
  </g>
</svg>`;

const SHANKHA_DIVIDER = `<div class="bb-divider" aria-hidden="true">
  <span class="bb-line"></span>
  <svg viewBox="0 0 64 20" fill="none" class="bb-motif">
    <path d="M32 2 C37 8 42 10 48 10 C42 10 37 12 32 18 C27 12 22 10 16 10 C22 10 27 8 32 2 Z" fill="currentColor"/>
    <circle cx="8" cy="10" r="2.2" fill="currentColor" opacity="0.7"/>
    <circle cx="56" cy="10" r="2.2" fill="currentColor" opacity="0.7"/>
  </svg>
  <span class="bb-line"></span>
</div>`;

const PETALS = `<div class="bb-petals" aria-hidden="true">
  ${Array.from({ length: 14 })
    .map(
      (_, i) =>
        `<span class="bb-petal bb-p-${i % 3}" style="--x:${(i * 7.1 + 4) % 94}%;--dur:${9 + (i % 4) * 2.4}s;--del:${(i * -1.05).toFixed(1)}s;--rot:${(i * 53) % 360}deg;"></span>`
    )
    .join('')}
</div>`;

export const bengaliBibahoClassicTemplate: WebsiteTemplate = {
  manifest: {
    id: 'bengali-bibaho-classic-001',
    name: 'Shubho Bibaho (Bengali)',
    category: 'invitations',
    description:
      'A long-form traditional Lal-Paar-Shada Bengali wedding Patri website with rotating Alpana lotus motifs, floating hibiscus petals, story timeline, full Biye ritual schedule, Bhuri Bhojon menu card, gallery lightbox, FAQ, calendar export, and RSVP burst.',
    version: '2.0.0',
    addedAt: '2026-12-24',
    style: 'editorial',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.bengaliAlpona,
    thumbnailPalette: { bg: '#fcfaf5', surface: '#f7ece7', primary: '#991b1b', accent: '#b45309', text: '#241715' },
    fields: [
      { name: 'invocation', label: 'Bengali Invocation', type: 'text', default: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ · শুভ বিবাহ ॥', section: 'hero' },
      { name: 'bride_name', label: 'Kone (Bride) Name', type: 'text', required: true, default: 'Ishita Mukherjee', section: 'hero' },
      { name: 'groom_name', label: 'Bor (Groom) Name', type: 'text', required: true, default: 'Sourav Chatterjee', section: 'hero' },
      { name: 'verse', label: 'Patri Verse / Intro', type: 'textarea', default: 'With the love and blessings of our parents, grandparents, and dear ones, we joyfully invite you to bless our union of two hearts, two cultures of Kolkata adda, and two families.', section: 'hero' },
      { name: 'wedding_date', label: 'Bibaho Date', type: 'date', required: true, default: '2027-02-07', section: 'hero' },
      { name: 'lagna_time', label: 'Shubho Lagna', type: 'text', default: '7:12 PM – 9:38 PM · Nishith Lagna', section: 'venue' },
      { name: 'hero_image', label: 'Alpana Courtyard Photo', type: 'image', default: LOCAL_ASSETS.bengaliAlpona, section: 'hero' },
      { name: 'show_petals', label: 'Enable Floating Hibiscus & Marigold Petals', type: 'checkbox', default: true, section: 'hero' },
      { name: 'bride_family', label: 'Bride’s Family (Kone Pokkho)', type: 'text', default: 'Daughter of Smt. Rituparna & Sri Subhashis Mukherjee, Ballygunge, Kolkata', section: 'families' },
      { name: 'groom_family', label: 'Groom’s Family (Bor Pokkho)', type: 'text', default: 'Son of Smt. Moumita & Sri Debashish Chatterjee, Salt Lake, Kolkata', section: 'families' },
      {
        name: 'story_milestones',
        label: 'Our Golpo (Story Timeline)',
        type: 'repeatable',
        section: 'story',
        itemLabel: 'Memory',
        default: [
          { time: 'October 2022', title: 'Pujo Adda at Ballygunge', detail: 'Introduced over khichuri, labra, and endless laughter on Ashtami afternoon.' },
          { time: 'January 2024', title: 'College Street & Coffee House', detail: 'Rainy afternoon tram rides, shared books, and conversations that never ran out.' },
          { time: 'August 2026', title: 'Ashirwad Ceremony', detail: 'Two families gathered with dhak, conch shells, and sweet nolen gur sandesh to bless our journey.' },
        ],
        itemFields: [
          { name: 'time', label: 'Date / Moment', type: 'text', required: true },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'detail', label: 'Story', type: 'textarea' },
        ],
      },
      {
        name: 'rituals',
        label: 'Biye Rituals & Schedule',
        type: 'repeatable',
        section: 'rituals',
        itemLabel: 'Ritual',
        default: [
          { day: 'Feb 06 · 1:00 PM', title: 'Aiburobhat', detail: 'Traditional farewell feast with family blessings, payesh & joyful laughter at home.' },
          { day: 'Feb 07 · 8:30 AM', title: 'Dodhi Mongol & Gaye Holud', detail: 'Turmeric & sandalwood ritual accompanied by conch shells (shankha) and uludhwani.' },
          { day: 'Feb 07 · 6:45 PM', title: 'Subho Drishti & Mala Bodol', detail: 'The auspicious first gaze behind betel leaves followed by exchanging floral garlands.' },
          { day: 'Feb 07 · 8:15 PM', title: 'Sindoor Daan & Saptapadi', detail: 'Sacred vermilion blessing and seven vows around the holy fire under the chandratap.' },
          { day: 'Feb 09 · 7:30 PM', title: 'Bou Bhat & Reception', detail: 'Grand Bengali feast welcoming the bride with traditional music and warmth.' },
        ],
        itemFields: [
          { name: 'day', label: 'Date & Time', type: 'text', required: true },
          { name: 'title', label: 'Ritual Name', type: 'text', required: true },
          { name: 'detail', label: 'Description', type: 'textarea' },
        ],
      },
      {
        name: 'bhojon_menu',
        label: 'Bhuri Bhojon Menu',
        type: 'repeatable',
        section: 'feast',
        itemLabel: 'Course',
        default: [
          { course: 'Swagatam', item: 'Aam Panna · Gondhoraj Cooler · Crispy Fish Fry' },
          { course: 'Shuru', item: 'Radhaballabhi · Chholar Dal with Coconut · Jhuri Aloo Bhaja' },
          { course: 'Mukhyo Bhojon', item: 'Basanti Pulao · Bhetki Paturi · Golda Chingri Malai Curry' },
          { course: 'Royal Classic', item: 'Slow-Cooked Kosha Mangsho · Chanar Dalna (Veg)' },
          { course: 'Mishti Mukh', item: 'Plastic Chutney · Nolen Gur Rosogolla · Mishti Doi · Meetha Paan' },
        ],
        itemFields: [
          { name: 'course', label: 'Course Name', type: 'text', required: true },
          { name: 'item', label: 'Dishes', type: 'text', required: true },
        ],
      },
      { name: 'venue_name', label: 'Venue Name', type: 'text', required: true, default: 'Sonar Tori Heritage Lawn', section: 'venue' },
      { name: 'venue_address', label: 'Venue Address', type: 'textarea', default: '24 Hindustan Park, Gariahat, Kolkata, West Bengal 700029', section: 'venue' },
      { name: 'maps_url', label: 'Google Maps Link', type: 'url', default: 'https://maps.google.com', section: 'venue' },
      { name: 'bhojon_note', label: 'Attire & Hospitality Note', type: 'text', default: 'Traditional Lal-Paar Tant, Jamdani, Baluchari sarees, and crisp Panjabis are warmly encouraged. Valet parking is available at the main gate.', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest Notes & FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'What time should guests arrive for Subho Drishti?', a: 'We recommend arriving by 6:15 PM on February 7 so everyone can comfortably gather around the courtyard before Bor Boron and Subho Drishti begin.' },
          { q: 'Are vegetarian Bengali dishes served separately?', a: 'Yes — a complete pure-vegetarian Bengali spread featuring Chholar Dal, Chanar Dalna, Mochar Ghonto, and seasonal mishti is served from a dedicated counter.' },
          { q: 'Is valet parking available at Hindustan Park?', a: 'Complimentary valet parking is provided at Gate 2, and Gariahat Metro / Ballygunge station are 10 minutes away.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'contact_phone', label: 'Family Phone / WhatsApp', type: 'text', default: '+91 98300 00000', section: 'rsvp' },
      { name: 'contact_email', label: 'Family Email', type: 'email', default: 'ishita.sourav.bibaho@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Lal-Paar Hero', defaultEnabled: true },
      { id: 'countdown', label: 'Lagna Countdown', optional: true, defaultEnabled: true },
      { id: 'families', label: 'Poribar (Families)', optional: true, defaultEnabled: true },
      { id: 'story', label: 'Amader Golpo (Timeline)', optional: true, defaultEnabled: true },
      { id: 'rituals', label: 'Biye Rituals', defaultEnabled: true },
      { id: 'feast', label: 'Bhuri Bhojon Menu', optional: true, defaultEnabled: true },
      { id: 'gallery', label: 'Courtyard Gallery', optional: true, defaultEnabled: true },
      { id: 'venue', label: 'Venue & Lagna', defaultEnabled: true },
      { id: 'faq', label: 'Guest FAQ', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'Ashirwad & RSVP', optional: true, defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'bengali-tradition', 'countdown', 'timeline', 'feast-menu', 'gallery-lightbox', 'faq-accordion', 'calendar-ics', 'rsvp-form'],
    defaultTheme: {
      primaryColor: '#991b1b',
      secondaryColor: '#b45309',
      backgroundColor: '#fcfaf5',
      surfaceColor: '#f7ece7',
      textColor: '#241715',
      mutedTextColor: '#69524c',
      buttonTextColor: '#fffdfb',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.bengaliAlpona, LOCAL_ASSETS.bengaliRajbari, LOCAL_ASSETS.hinduDiya],
  renderHtml: (ctx) => {
    const bride = str(ctx.data.bride_name, 'Ishita');
    const groom = str(ctx.data.groom_name, 'Sourav');
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.bengaliAlpona);
    const rituals = list(ctx.data.rituals);
    const story = list(ctx.data.story_milestones);
    const menu = list(ctx.data.bhojon_menu);
    const faqs = list(ctx.data.faqs);
    const showPetals = bool(ctx.data.show_petals, true);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'bb-hero')}>
        <div class="bb-paar-border" aria-hidden="true"></div>
        ${showPetals ? PETALS : ''}
        <nav class="bb-nav" aria-label="Wedding sections">
          <a href="#families">Poribar</a>
          <a href="#story">Golpo</a>
          <a href="#rituals">Rituals</a>
          <a href="#feast">Bhojon</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <div class="bb-wrap bb-hero-grid">
          <div class="bb-hero-copy">
            <p class="bb-inv bb-in" style="--d:0.05s">${ctx.escapeHtml(str(ctx.data.invocation, '॥ শুভ বিবাহ ॥'))}</p>
            <h1 class="bb-in" style="--d:0.18s">
              <span>${ctx.escapeHtml(bride)}</span>
              <span class="bb-weds">&amp;</span>
              <span>${ctx.escapeHtml(groom)}</span>
            </h1>
            <div class="bb-in" style="--d:0.28s">${SHANKHA_DIVIDER}</div>
            <p class="bb-date bb-in" style="--d:0.36s">${ctx.escapeHtml(dateLabel)} · Kolkata</p>
            <p class="bb-verse bb-in" style="--d:0.44s">${ctx.escapeHtml(str(ctx.data.verse))}</p>
            <div class="bb-actions bb-in" style="--d:0.54s">
              <a href="#rsvp" class="bb-btn">Send Ashirwad &amp; RSVP</a>
              <a href="#rituals" class="bb-btn-out">Rituals</a>
              ${rawDate ? `<button type="button" class="bb-btn-text" data-ics-title="${ctx.escapeAttr(`${bride} & ${groom} — Shubho Bibaho`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">Save Date (.ics)</button>` : ''}
            </div>
          </div>
          <div class="bb-hero-visual bb-in" style="--d:0.32s">
            <div class="bb-alpana-bg">${ALPANA_SVG}</div>
            ${heroImg ? `<div class="bb-photo-frame"><img data-lightbox src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(`${bride} and ${groom} Bengali wedding alpana courtyard`)}" /></div>` : ''}
          </div>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('countdown') && rawDate) {
      parts.push(`<section ${secAttr(ctx, 'countdown', 'bb-cd-bar')}>
        <div class="bb-wrap bb-rev">
          <p class="bb-cd-kicker">Shubho Lagna Countdown</p>
          <div class="bb-cd" data-bb-cd="${ctx.escapeAttr(rawDate)}">
            <div><strong data-u="d">--</strong><span>Days</span></div>
            <div><strong data-u="h">--</strong><span>Hours</span></div>
            <div><strong data-u="m">--</strong><span>Minutes</span></div>
            <div><strong data-u="s">--</strong><span>Seconds</span></div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('families')) {
      parts.push(`<section ${secAttr(ctx, 'families', 'bb-sec bb-surface')}>
        <div class="bb-wrap bb-rev">
          <div class="bb-head">
            <p class="bb-kicker">Poribar &amp; Ashirwad</p>
            <h2>With Love From Our Families</h2>
            ${SHANKHA_DIVIDER}
          </div>
          <div class="bb-fam-grid">
            <div class="bb-fam-card">
              <span>Kone Pokkho</span>
              <h3>${ctx.escapeHtml(bride)}</h3>
              <p>${ctx.escapeHtml(str(ctx.data.bride_family))}</p>
            </div>
            <div class="bb-fam-alpana" aria-hidden="true">${ALPANA_SVG}</div>
            <div class="bb-fam-card">
              <span>Bor Pokkho</span>
              <h3>${ctx.escapeHtml(groom)}</h3>
              <p>${ctx.escapeHtml(str(ctx.data.groom_family))}</p>
            </div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('story') && story.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'story', 'bb-sec')}>
        <div class="bb-wrap">
          <div class="bb-head bb-rev">
            <p class="bb-kicker">Amader Golpo</p>
            <h2>How Our Journey Began</h2>
            ${SHANKHA_DIVIDER}
          </div>
          <div class="bb-story-grid">
            ${story
              .map(
                (s, i) => `<article class="bb-story-card bb-rev" style="--st:${(i * 0.08).toFixed(2)}s">
              <span class="bb-s-time">${ctx.escapeHtml(s.time)}</span>
              <h3>${ctx.escapeHtml(s.title)}</h3>
              <p>${ctx.escapeHtml(s.detail)}</p>
            </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rituals') && rituals.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'rituals', 'bb-sec bb-surface')}>
        <div class="bb-wrap">
          <div class="bb-head bb-rev">
            <p class="bb-kicker">Anushthan Suchi</p>
            <h2>Wedding Rituals</h2>
            ${SHANKHA_DIVIDER}
          </div>
          <div class="bb-ritual-list">
            ${rituals
              .map(
                (r, i) => `<article class="bb-ritual-row bb-rev" style="--st:${(i * 0.07).toFixed(2)}s">
              <div class="bb-r-time"><span>0${i + 1}</span>${ctx.escapeHtml(r.day)}</div>
              <div class="bb-r-body"><h3>${ctx.escapeHtml(r.title)}</h3><p>${ctx.escapeHtml(r.detail)}</p></div>
            </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('feast') && menu.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'feast', 'bb-sec')}>
        <div class="bb-narrow bb-rev">
          <div class="bb-menu-card">
            <p class="bb-kicker">Bhuri Bhojon</p>
            <h2>Traditional Wedding Feast</h2>
            ${SHANKHA_DIVIDER}
            <div class="bb-menu-rows">
              ${menu
                .map(
                  (m) => `<div class="bb-m-row"><span>${ctx.escapeHtml(m.course)}</span><strong>${ctx.escapeHtml(m.item)}</strong></div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('gallery')) {
      const photos = [
        { src: heroImg, cap: 'Alpana & Shankha Courtyard' },
        { src: LOCAL_ASSETS.bengaliRajbari, cap: 'Evening Illumination' },
        { src: LOCAL_ASSETS.hinduDiya, cap: 'Diyas & Marigold Blessings' },
      ];
      parts.push(`<section ${secAttr(ctx, 'gallery', 'bb-sec bb-surface')}>
        <div class="bb-wrap">
          <div class="bb-head bb-rev">
            <p class="bb-kicker">Chhobi Ghar</p>
            <h2>Heritage &amp; Atmosphere</h2>
            ${SHANKHA_DIVIDER}
          </div>
          <div class="bb-gal">
            ${photos
              .map(
                (p, i) => `<figure class="bb-gal-item bb-rev" style="--st:${(i * 0.08).toFixed(2)}s">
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
      parts.push(`<section ${secAttr(ctx, 'venue', 'bb-sec')}>
        <div class="bb-wrap bb-venue-grid bb-rev">
          <div>
            <p class="bb-kicker">Sthan &amp; Lagna</p>
            <h2>${ctx.escapeHtml(str(ctx.data.venue_name))}</h2>
            <p class="bb-addr">${ctx.escapeHtml(str(ctx.data.venue_address))}</p>
            ${ctx.data.lagna_time ? `<p class="bb-lagna"><strong>Shubho Lagna:</strong> ${ctx.escapeHtml(ctx.data.lagna_time)}</p>` : ''}
            ${ctx.data.maps_url ? `<a class="bb-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">Open Google Maps &rarr;</a>` : ''}
          </div>
          <div class="bb-bhojon-card">
            <span>Atithi Devo Bhava</span>
            <h3>Attire &amp; Hospitality</h3>
            <p>${ctx.escapeHtml(str(ctx.data.bhojon_note))}</p>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'bb-sec bb-surface')}>
        <div class="bb-narrow">
          <div class="bb-head bb-rev">
            <p class="bb-kicker">Guest Guide</p>
            <h2>Frequently Asked Questions</h2>
            ${SHANKHA_DIVIDER}
          </div>
          <div class="bb-faq-list">
            ${faqs
              .map(
                (f, i) => `<details class="bb-faq bb-rev" style="--st:${(i * 0.06).toFixed(2)}s" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(f.q)}</span><span class="bb-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body bb-ans">${ctx.escapeHtml(f.a)}</div>
            </details>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rsvp')) {
      parts.push(`<section ${secAttr(ctx, 'rsvp', 'bb-sec')}>
        <div class="bb-narrow bb-rev">
          <div class="bb-rsvp-box">
            <p class="bb-kicker">Nimantran</p>
            <h2>Join Our Celebration</h2>
            <form class="bb-form" id="bbForm">
              <label>Your Name<input type="text" name="guest" required placeholder="Full name or family" /></label>
              <div class="bb-f-row">
                <label>Attendance<select name="status"><option value="attending">Joyfully Attending</option><option value="blessings">Sending Ashirwad</option></select></label>
                <label>Guests<input type="number" name="count" min="1" max="15" value="2" /></label>
              </div>
              <label>Wishes &amp; Notes<textarea name="note" rows="2" placeholder="Optional message for the bride & groom"></textarea></label>
              <button type="submit" class="bb-btn bb-full">Confirm RSVP</button>
              <p class="bb-msg" id="bbMsg" aria-live="polite"></p>
            </form>
            <p class="bb-contact">Contact: ${ctx.escapeHtml(str(ctx.data.contact_phone))} · <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a></p>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'bb-footer')}>
        <div class="bb-paar-border" aria-hidden="true"></div>
        <div class="bb-footer-in">
          <p class="bb-f-ben">॥ এসো মিলি আনন্দে, শুভ বিবাহে ॥</p>
          <p>${ctx.escapeHtml(bride)} &amp; ${ctx.escapeHtml(groom)}${dateLabel ? ` · ${ctx.escapeHtml(dateLabel)}` : ''}</p>
        </div>
      </footer>`);
    }

    return parts.join('\n');
  },
  css: `
@keyframes bbRise { from { opacity: 0; transform: translate3d(0, 22px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
@keyframes bbSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes bbTick { 0% { transform: scale(0.9); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
@keyframes bbPetal {
  0% { transform: translate3d(0, -10%, 0) rotate(var(--rot)); opacity: 0; }
  12% { opacity: 0.8; }
  55% { transform: translate3d(24px, 420px, 0) rotate(calc(var(--rot) + 180deg)); opacity: 0.72; }
  100% { transform: translate3d(-16px, 860px, 0) rotate(calc(var(--rot) + 360deg)); opacity: 0; }
}
@keyframes bbBurst {
  0% { transform: translate3d(0,0,0) rotate(0deg); opacity: 1; }
  100% { transform: translate3d(var(--bx), var(--by), 0) rotate(380deg) scale(0.5); opacity: 0; }
}
.bb-in { opacity: 0; animation: bbRise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: var(--d, 0s); }
.bb-rev { opacity: 0; transform: translate3d(0, 22px, 0); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: var(--st, 0s); }
.bb-rev.vis, .bb-rev.is-visible, .bb-rev.wc-in-view { opacity: 1; transform: translate3d(0, 0, 0); }
.bb-paar-border { height: 10px; width: 100%; background: repeating-linear-gradient(90deg, var(--wc-primary) 0px, var(--wc-primary) 16px, var(--wc-secondary) 16px, var(--wc-secondary) 22px, #fcfaf5 22px, #fcfaf5 26px); }
.bb-wrap { max-width: 1120px; margin: 0 auto; padding: 0 1.5rem; }
.bb-narrow { max-width: 700px; margin: 0 auto; padding: 0 1.5rem; }
.bb-hero { position: relative; overflow: hidden; background: var(--wc-bg); }
.bb-nav { position: relative; z-index: 3; display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap; padding: 1.15rem 1rem 0; font-size: 0.76rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-muted); }
.bb-nav a { text-decoration: none; border-bottom: 1px solid transparent; padding-bottom: 2px; transition: color 0.2s, border-color 0.2s; }
.bb-nav a:hover { color: var(--wc-primary); border-color: var(--wc-secondary); }
.bb-petals { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 1; }
.bb-petal { position: absolute; top: 0; left: var(--x); width: 10px; height: 14px; border-radius: 75% 15% 75% 25%; opacity: 0; animation: bbPetal var(--dur) linear infinite; animation-delay: var(--del); }
.bb-p-0 { background: #dc2626; }
.bb-p-1 { background: #f59e0b; }
.bb-p-2 { background: #991b1b; width: 8px; height: 12px; }
.bb-hero-grid { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 1.05fr; gap: 3rem; align-items: center; padding: calc(var(--wc-space) * 0.8) 1.5rem var(--wc-space); }
.bb-inv { color: var(--wc-primary); font-weight: 600; font-size: 0.94rem; letter-spacing: 0.04em; margin-bottom: 1rem; }
.bb-hero h1 { display: flex; flex-direction: column; gap: 0.1rem; font-size: clamp(2.4rem, 5vw, 4.1rem); font-weight: 400; color: var(--wc-primary); line-height: 1.08; }
.bb-weds { font-style: italic; font-size: 0.58em; color: var(--wc-secondary); }
.bb-divider { display: flex; align-items: center; gap: 0.65rem; max-width: 220px; margin: 1.15rem 0; color: var(--wc-secondary); }
.bb-head .bb-divider, .bb-menu-card .bb-divider { margin: 1rem auto 0; }
.bb-line { flex: 1; height: 1px; background: currentColor; opacity: 0.55; }
.bb-motif { width: 46px; height: 14px; flex-shrink: 0; }
.bb-date { font-size: 0.85rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-secondary); margin-bottom: 1rem; }
.bb-verse { font-size: 1.02rem; color: var(--wc-muted); line-height: 1.72; max-width: 48ch; margin-bottom: 1.85rem; }
.bb-actions { display: flex; align-items: center; gap: 0.8rem; flex-wrap: wrap; }
.bb-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.85rem; border: 1px solid var(--wc-primary); border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 500; text-decoration: none; cursor: pointer; transition: transform 0.2s, opacity 0.2s; }
.bb-btn:hover { transform: translateY(-2px); opacity: 0.92; }
.bb-btn-out { display: inline-block; border: 1px solid rgba(153,27,27,0.35); color: var(--wc-primary); padding: 0.85rem 1.6rem; border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 500; text-decoration: none; }
.bb-btn-text { background: transparent; border: none; border-bottom: 1px solid rgba(180,83,9,0.5); color: var(--wc-secondary); font: inherit; font-size: 0.86rem; font-weight: 600; padding: 0.45rem 0.25rem; cursor: pointer; }
.bb-full { width: 100%; }
.bb-hero-visual { position: relative; display: flex; justify-content: center; align-items: center; padding: 1.25rem; }
.bb-alpana-bg { position: absolute; width: 112%; max-width: 520px; color: var(--wc-primary); opacity: 0.12; pointer-events: none; animation: bbSpin 85s linear infinite; }
.bb-alpana-bg svg { width: 100%; height: 100%; }
.bb-photo-frame { position: relative; z-index: 2; width: 100%; padding: 8px; background: var(--wc-bg); border: 2px solid var(--wc-primary); border-radius: var(--wc-radius); outline: 1px solid var(--wc-secondary); outline-offset: 5px; }
.bb-photo-frame img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: calc(var(--wc-radius) * 0.5); }
.bb-cd-bar { background: var(--wc-primary); color: #fffbf5; padding: 2.5rem 0; text-align: center; }
.bb-cd-kicker { font-size: 0.78rem; letter-spacing: 0.16em; text-transform: uppercase; color: #fde68a; margin-bottom: 1.15rem; font-weight: 600; }
.bb-cd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 640px; margin: 0 auto; }
.bb-cd div { padding: 0.9rem 0.5rem; border: 1px solid rgba(253,230,138,0.3); border-radius: var(--wc-radius); transition: transform 0.22s ease; }
.bb-cd div:hover { transform: translateY(-3px); }
.bb-cd strong { display: block; font-family: var(--wc-font-heading); font-size: clamp(1.8rem, 4vw, 2.7rem); color: #fde68a; font-variant-numeric: tabular-nums; }
.bb-cd strong.bb-tick { animation: bbTick 0.3s ease; }
.bb-cd span { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85; }
.bb-sec { padding: var(--wc-space) 0; }
.bb-surface { background: var(--wc-surface); }
.bb-head { text-align: center; margin-bottom: 2.5rem; }
.bb-kicker { font-size: 0.76rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--wc-secondary); margin-bottom: 0.45rem; }
.bb-sec h2 { font-size: clamp(1.85rem, 3.6vw, 2.6rem); font-weight: 400; color: var(--wc-primary); }
.bb-fam-grid { display: grid; grid-template-columns: 1fr 110px 1fr; gap: 2rem; align-items: center; text-align: center; }
.bb-fam-card { background: var(--wc-bg); padding: 2rem 1.5rem; border: 1px solid rgba(153,27,27,0.22); border-radius: var(--wc-radius); transition: transform 0.25s ease; }
.bb-fam-card:hover { transform: translateY(-4px); }
.bb-fam-card span { font-size: 0.74rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; }
.bb-fam-card h3 { font-size: 1.55rem; font-weight: 400; color: var(--wc-primary); margin: 0.5rem 0; }
.bb-fam-card p { font-size: 0.93rem; color: var(--wc-muted); }
.bb-fam-alpana { width: 92px; height: 92px; margin: 0 auto; color: var(--wc-primary); opacity: 0.42; animation: bbSpin 65s linear infinite reverse; }
.bb-story-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.bb-story-card { background: var(--wc-surface); border: 1px solid rgba(153,27,27,0.22); border-radius: var(--wc-radius); padding: 1.75rem; transition: transform 0.25s ease; }
.bb-story-card:hover { transform: translateY(-4px); }
.bb-s-time { font-size: 0.76rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--wc-secondary); }
.bb-story-card h3 { font-size: 1.32rem; font-weight: 400; color: var(--wc-primary); margin: 0.45rem 0 0.5rem; }
.bb-story-card p { font-size: 0.93rem; color: var(--wc-muted); line-height: 1.65; }
.bb-ritual-list { max-width: 820px; margin: 0 auto; border-top: 1px solid rgba(153,27,27,0.25); }
.bb-ritual-row { display: grid; grid-template-columns: 200px 1fr; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid rgba(153,27,27,0.16); transition: transform 0.22s ease; }
.bb-ritual-row:hover { transform: translateX(6px); }
.bb-r-time { font-size: 0.86rem; font-weight: 600; color: var(--wc-primary); display: flex; flex-direction: column; gap: 0.2rem; }
.bb-r-time span { font-family: "IBM Plex Mono", monospace; font-size: 0.74rem; color: var(--wc-secondary); }
.bb-r-body h3 { font-size: 1.35rem; font-weight: 400; margin-bottom: 0.35rem; }
.bb-r-body p { font-size: 0.94rem; color: var(--wc-muted); line-height: 1.65; }
.bb-menu-card { background: var(--wc-surface); padding: 2.75rem 2.25rem; border-radius: var(--wc-radius); border: 1.5px solid rgba(180,83,9,0.38); outline: 1px solid rgba(153,27,27,0.22); outline-offset: 6px; text-align: center; }
.bb-menu-rows { margin-top: 1.75rem; text-align: left; border-top: 1px solid rgba(153,27,27,0.18); }
.bb-m-row { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid rgba(153,27,27,0.14); }
.bb-m-row span { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--wc-secondary); font-weight: 600; flex-shrink: 0; }
.bb-m-row strong { font-family: var(--wc-font-heading); font-weight: 400; font-size: 1.08rem; color: var(--wc-text); text-align: right; }
.bb-gal { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.bb-gal-item { margin: 0; }
.bb-gal-item div { overflow: hidden; border-radius: var(--wc-radius); border: 1px solid rgba(153,27,27,0.28); aspect-ratio: 4/3; }
.bb-gal-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.bb-gal-item:hover img { transform: scale(1.06); }
.bb-gal-item figcaption { text-align: center; font-size: 0.84rem; color: var(--wc-muted); margin-top: 0.6rem; font-style: italic; }
.bb-venue-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 2.5rem; align-items: center; }
.bb-addr { font-size: 1.05rem; margin: 0.75rem 0; }
.bb-lagna { font-size: 0.95rem; color: var(--wc-primary); margin-bottom: 1rem; }
.bb-link { display: inline-block; color: var(--wc-primary); font-weight: 600; text-decoration: none; border-bottom: 1px solid var(--wc-primary); }
.bb-bhojon-card { background: var(--wc-surface); padding: 2rem; border-radius: var(--wc-radius); border: 1px solid rgba(180,83,9,0.32); }
.bb-bhojon-card span { font-size: 0.74rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; }
.bb-bhojon-card h3 { font-size: 1.45rem; font-weight: 400; color: var(--wc-primary); margin: 0.4rem 0 0.75rem; }
.bb-bhojon-card p { font-size: 0.94rem; color: var(--wc-muted); line-height: 1.7; }
.bb-faq-list { border-top: 1px solid rgba(153,27,27,0.22); }
.bb-faq { border-bottom: 1px solid rgba(153,27,27,0.16); padding: 1.1rem 0; }
.bb-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.14rem; color: var(--wc-text); }
.bb-plus { font-size: 1.3rem; color: var(--wc-secondary); transition: transform 0.22s ease; }
.bb-faq[open] .bb-plus { transform: rotate(45deg); }
.bb-ans { padding-top: 0.65rem; font-size: 0.93rem; color: var(--wc-muted); line-height: 1.7; }
.bb-rsvp-box { background: var(--wc-surface); padding: 2.5rem 2rem; border-radius: var(--wc-radius); border: 1px solid rgba(153,27,27,0.28); text-align: center; }
.bb-form { display: grid; gap: 1rem; text-align: left; margin-top: 1.5rem; }
.bb-f-row { display: grid; grid-template-columns: 1.5fr 0.7fr; gap: 1rem; }
.bb-form label { display: grid; gap: 0.35rem; font-size: 0.82rem; font-weight: 600; }
.bb-form input, .bb-form select, .bb-form textarea { width: 100%; padding: 0.72rem 0.85rem; border: 1px solid rgba(153,27,27,0.22); border-radius: var(--wc-radius); background: #fff; color: #241715; font: inherit; }
.bb-msg { text-align: center; color: var(--wc-primary); font-size: 0.9rem; font-weight: 500; min-height: 1.2em; }
.bb-contact { margin-top: 1.2rem; font-size: 0.82rem; color: var(--wc-muted); }
.bb-contact a { color: var(--wc-primary); text-decoration: none; }
.bb-footer { background: var(--wc-primary); color: #fffbf5; }
.bb-footer-in { padding: 2.75rem 1.5rem; text-align: center; font-size: 0.88rem; }
.bb-f-ben { font-size: 1.08rem; color: #fde68a; margin-bottom: 0.45rem; }
.bb-burst { position: fixed; width: 10px; height: 14px; border-radius: 75% 15% 75% 25%; pointer-events: none; z-index: 60; animation: bbBurst 1.35s ease-out forwards; }
@media (max-width: 820px) {
  .bb-hero-grid, .bb-fam-grid, .bb-story-grid, .bb-gal, .bb-venue-grid, .bb-ritual-row, .bb-f-row { grid-template-columns: 1fr; }
  .bb-m-row { flex-direction: column; gap: 0.2rem; }
  .bb-m-row strong { text-align: left; }
  .bb-cd { grid-template-columns: repeat(2, 1fr); }
  .bb-fam-alpana { width: 62px; height: 62px; }
}
@media (prefers-reduced-motion: reduce) {
  .bb-in, .bb-rev, .bb-alpana-bg, .bb-fam-alpana, .bb-petal { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
  .bb-petals { display: none; }
}
`,
  js: `
(function () {
  var pr = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cd = document.querySelector('[data-bb-cd]');
  if (cd) {
    var tgt = new Date(cd.getAttribute('data-bb-cd') + 'T00:00:00').getTime();
    var prev = {};
    function setU(u, v) {
      var el = cd.querySelector('[data-u="' + u + '"]');
      if (!el) return;
      var s = String(v).padStart(2, '0');
      if (prev[u] !== s) {
        el.textContent = s;
        if (!pr && prev[u] !== undefined) { el.classList.remove('bb-tick'); void el.offsetWidth; el.classList.add('bb-tick'); }
        prev[u] = s;
      }
    }
    function tick() {
      var d = Math.max(0, tgt - Date.now());
      setU('d', Math.floor(d / 86400000));
      setU('h', Math.floor((d % 86400000) / 3600000));
      setU('m', Math.floor((d % 3600000) / 60000));
      setU('s', Math.floor((d % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }
  var form = document.getElementById('bbForm');
  var msg = document.getElementById('bbMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="guest"]').value.trim();
      var btn = form.querySelector('button[type="submit"]');
      if (!pr && btn) {
        var r = btn.getBoundingClientRect();
        var cs = ['#dc2626', '#f59e0b', '#991b1b', '#fde047'];
        for (var i = 0; i < 24; i++) {
          var p = document.createElement('span');
          p.className = 'bb-burst';
          var a = (Math.PI * 2 * i) / 24;
          p.style.left = (r.left + r.width / 2) + 'px';
          p.style.top = (r.top + r.height / 2) + 'px';
          p.style.background = cs[i % cs.length];
          p.style.setProperty('--bx', Math.cos(a) * (80 + Math.random() * 120) + 'px');
          p.style.setProperty('--by', Math.sin(a) * (80 + Math.random() * 120) + 50 + 'px');
          document.body.appendChild(p);
          (function (n) { setTimeout(function () { n.remove(); }, 1400); })(p);
        }
      }
      msg.textContent = 'Dhanyabad, ' + name + '! Your blessings and RSVP have been recorded locally.';
      form.reset();
    });
  }
})();
`,
};
