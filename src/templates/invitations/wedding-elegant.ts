import { WebsiteTemplate } from '../../types';
import { bool, formatReadableDate, list, LOCAL_ASSETS, secAttr, str } from '../helpers';

const MANDALA_SVG = `<svg class="hw-mandala" viewBox="0 0 200 200" fill="none" aria-hidden="true">
  <g stroke="currentColor" stroke-width="0.9">
    <circle cx="100" cy="100" r="94" stroke-dasharray="3 3" opacity="0.55"/>
    <circle cx="100" cy="100" r="82" opacity="0.7"/>
    <circle cx="100" cy="100" r="64" opacity="0.5"/>
    <circle cx="100" cy="100" r="42" opacity="0.65"/>
    <circle cx="100" cy="100" r="18" opacity="0.8"/>
    <path d="M100 6 C112 34 112 52 100 64 C88 52 88 34 100 6 Z" opacity="0.6"/>
    <path d="M100 194 C112 166 112 148 100 136 C88 148 88 166 100 194 Z" opacity="0.6"/>
    <path d="M6 100 C34 88 52 88 64 100 C52 112 34 112 6 100 Z" opacity="0.6"/>
    <path d="M194 100 C166 88 148 88 136 100 C148 112 166 112 194 100 Z" opacity="0.6"/>
    <path d="M33.5 33.5 C61.8 44.8 74.5 57.5 74.5 74.5 C57.5 74.5 44.8 61.8 33.5 33.5 Z" opacity="0.5"/>
    <path d="M166.5 33.5 C155.2 61.8 142.5 74.5 125.5 74.5 C125.5 57.5 138.2 44.8 166.5 33.5 Z" opacity="0.5"/>
    <path d="M33.5 166.5 C44.8 138.2 57.5 125.5 74.5 125.5 C74.5 142.5 61.8 155.2 33.5 166.5 Z" opacity="0.5"/>
    <path d="M166.5 166.5 C138.2 155.2 125.5 142.5 125.5 125.5 C142.5 125.5 155.2 138.2 166.5 166.5 Z" opacity="0.5"/>
    <path d="M100 26 L114 48 L100 58 L86 48 Z" opacity="0.7"/>
    <path d="M100 174 L114 152 L100 142 L86 152 Z" opacity="0.7"/>
    <path d="M26 100 L48 86 L58 100 L48 114 Z" opacity="0.7"/>
    <path d="M174 100 L152 86 L142 100 L152 114 Z" opacity="0.7"/>
    <circle cx="100" cy="100" r="6" fill="currentColor" opacity="0.75"/>
  </g>
</svg>`;

const DIYA_SVG = `<svg class="hw-diya-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <path class="hw-flame" d="M16 4 C19.5 9 20.5 12.5 16 15.5 C11.5 12.5 12.5 9 16 4 Z" fill="#f59e0b"/>
  <path class="hw-flame-inner" d="M16 8.5 C17.8 11 18 12.8 16 14.2 C14 12.8 14.2 11 16 8.5 Z" fill="#fef3c7"/>
  <path d="M5 18 C5 23.5 10 26 16 26 C22 26 27 23.5 27 18 C22.5 19.5 9.5 19.5 5 18 Z" fill="currentColor" opacity="0.9"/>
  <ellipse cx="16" cy="18" rx="11" ry="2.2" fill="#d97706" opacity="0.5"/>
</svg>`;

const DIVIDER_SVG = `<div class="hw-divider" aria-hidden="true">
  <span class="hw-div-line"></span>
  <svg viewBox="0 0 40 16" fill="none" class="hw-div-motif">
    <path d="M20 1 L24 8 L20 15 L16 8 Z" fill="currentColor"/>
    <path d="M10 8 C12 5 14 5 16 8 C14 11 12 11 10 8 Z" fill="currentColor" opacity="0.65"/>
    <path d="M30 8 C28 5 26 5 24 8 C26 11 28 11 30 8 Z" fill="currentColor" opacity="0.65"/>
    <circle cx="4" cy="8" r="1.6" fill="currentColor" opacity="0.5"/>
    <circle cx="36" cy="8" r="1.6" fill="currentColor" opacity="0.5"/>
  </svg>
  <span class="hw-div-line"></span>
</div>`;

const PETALS_HTML = `<div class="hw-petals" aria-hidden="true">
  ${Array.from({ length: 16 })
    .map(
      (_, i) =>
        `<span class="hw-petal hw-petal-${i % 3}" style="--x:${(i * 6.4 + 3) % 94}%;--dur:${9 + (i % 5) * 2.1}s;--del:${(i * -0.85).toFixed(1)}s;--rot:${(i * 47) % 360}deg;"></span>`
    )
    .join('')}
</div>`;

export const weddingElegantTemplate: WebsiteTemplate = {
  manifest: {
    id: 'wedding-elegant-001',
    name: 'Royal Hindu Wedding',
    category: 'invitations',
    description:
      'A long-form royal Hindu Indian wedding website with Ganesh invocation, animated mandala & marigold petals, love-story timeline, Haldi/Mehendi/Sangeet/Pheras schedule, dress-code palette, photo gallery lightbox, travel FAQ, calendar export, and celebratory RSVP.',
    version: '3.0.0',
    addedAt: '2026-12-24',
    style: 'editorial',
    layout: 'centered',
    supportsSingleHtml: true,
    thumbnailImage: LOCAL_ASSETS.hinduMandap,
    thumbnailPalette: { bg: '#fdf8f2', surface: '#f7ece0', primary: '#7f1d1d', accent: '#c27803', text: '#2b1d14' },
    fields: [
      { name: 'invocation', label: 'Sacred Invocation', type: 'text', default: '॥ श्री गणेशाय नमः ॥', section: 'hero' },
      { name: 'partner_one', label: 'Bride Name', type: 'text', required: true, default: 'Ananya Verma', section: 'hero' },
      { name: 'partner_two', label: 'Groom Name', type: 'text', required: true, default: 'Rohan Malhotra', section: 'hero' },
      { name: 'tagline', label: 'Invitation Verse', type: 'text', default: 'Together with our families, we warmly invite you to seek blessings and celebrate our sacred union in the Pink City of Jaipur', section: 'hero' },
      { name: 'wedding_date', label: 'Shubh Vivah Date', type: 'date', required: true, default: '2027-02-14', section: 'hero' },
      { name: 'muhurat_time', label: 'Shubh Muhurat Time', type: 'text', default: '7:45 PM onwards · Abhijit Muhurat', section: 'venue' },
      { name: 'hero_image', label: 'Mandap Hero Photo', type: 'image', default: LOCAL_ASSETS.hinduMandap, section: 'hero' },
      { name: 'venue_image', label: 'Ceremony Details Photo', type: 'image', default: LOCAL_ASSETS.hinduDiya, section: 'venue' },
      { name: 'gallery_three', label: 'Gallery Third Photo', type: 'image', default: LOCAL_ASSETS.weddingHero, section: 'gallery' },
      { name: 'show_petals', label: 'Enable Floating Marigold Petals Animation', type: 'checkbox', default: true, section: 'hero' },
      { name: 'bride_parents', label: 'Bride’s Family', type: 'text', default: 'Daughter of Mrs. Meera & Mr. Rajesh Verma · Granddaughter of Smt. Shakuntala Devi Verma, Jaipur', section: 'families' },
      { name: 'groom_parents', label: 'Groom’s Family', type: 'text', default: 'Son of Mrs. Sunita & Mr. Vikram Malhotra · Grandson of Late Shri Harish Malhotra, New Delhi', section: 'families' },
      { name: 'story_heading', label: 'Story Heading', type: 'text', default: 'Our Journey Together', section: 'story' },
      { name: 'story_body', label: 'Story Text', type: 'textarea', default: 'What began as a lively conversation over masala chai at a cousin’s Diwali gathering blossomed into a lifelong friendship. Across quiet Sunday mornings, spontaneous road trips, and shared family traditions, we found home in each other. With the blessings of our elders and the warmth of our loved ones, we now step forward into the sacred bond of marriage.', section: 'story' },
      {
        name: 'milestones',
        label: 'Love Story Timeline',
        type: 'repeatable',
        section: 'story',
        itemLabel: 'Milestone',
        default: [
          { year: 'November 2021', title: 'First Conversation', detail: 'Met at a family Diwali dinner in Jaipur and talked long after the last diya dimmed.' },
          { year: 'March 2023', title: 'First Journey Together', detail: 'Watched sunrise over Lake Pichola in Udaipur and discovered a shared love for slow mornings and street food.' },
          { year: 'December 2025', title: 'The Proposal', detail: 'On a quiet winter evening surrounded by marigold lanterns, Rohan asked Ananya to walk through life together.' },
          { year: 'February 2027', title: 'Shubh Vivah', detail: 'Beginning our new chapter beneath the heritage arches with the blessings of both families.' },
        ],
        itemFields: [
          { name: 'year', label: 'Date / Year', type: 'text', required: true },
          { name: 'title', label: 'Milestone Title', type: 'text', required: true },
          { name: 'detail', label: 'Short Story', type: 'textarea' },
        ],
      },
      {
        name: 'events',
        label: 'Wedding Ceremonies',
        type: 'repeatable',
        section: 'schedule',
        itemLabel: 'Ceremony',
        default: [
          { day: 'Feb 12 · 10:30 AM', title: 'Haldi Ceremony', detail: 'Sun-kissed turmeric blessings, marigold blooms & folk songs · Courtyard Lawn', attire: 'Shades of Yellow & Ivory' },
          { day: 'Feb 12 · 5:00 PM', title: 'Mehendi & Sangeet', detail: 'Henna artistry, family performances & dhol evening · Amber Pavilion', attire: 'Emerald, Teal & Festive Indo-Western' },
          { day: 'Feb 13 · 11:00 AM', title: 'Grah Shanti & Ganesh Puja', detail: 'Sacred morning prayers invoking peace and auspicious beginnings · Heritage Verandah', attire: 'Saffron, Peach or Cream Silk' },
          { day: 'Feb 14 · 6:00 PM', title: 'Baraat & Varmala', detail: 'Royal wedding procession followed by floral garland exchange · Palace Gate', attire: 'Traditional Royal Ethnic' },
          { day: 'Feb 14 · 7:45 PM', title: 'Shubh Vivah & Pheras', detail: 'Sacred Saat Phere around the holy agni under the mandap · Heritage Courtyard', attire: 'Silk Sarees, Lehengas & Sherwanis' },
          { day: 'Feb 15 · 7:30 PM', title: 'Grand Reception', detail: 'Royal Rajasthani feast, blessings & celebrations · Darbar Ballroom', attire: 'Formal Indian or Evening Wear' },
        ],
        itemFields: [
          { name: 'day', label: 'Date & Time', type: 'text', required: true },
          { name: 'title', label: 'Ceremony Name', type: 'text', required: true },
          { name: 'detail', label: 'Venue & Description', type: 'text' },
          { name: 'attire', label: 'Dress Code', type: 'text' },
        ],
      },
      {
        name: 'dress_notes',
        label: 'Dress Code Palette',
        type: 'repeatable',
        section: 'attire',
        itemLabel: 'Palette',
        default: [
          { event: 'Haldi', colors: 'Marigold · Mustard · Ivory', swatch: '#f59e0b', note: 'Lightweight kurtas, cotton sarees, and comfortable footwear for the sunlit lawn.' },
          { event: 'Mehendi & Sangeet', colors: 'Emerald · Peacock Teal · Gold', swatch: '#0f766e', note: 'Sparkling festive silhouettes ready for an evening of dancing and music.' },
          { event: 'Shubh Vivah', colors: 'Sindoor · Crimson · Antique Gold', swatch: '#7f1d1d', note: 'Classic Banarasi or Kanjeevaram silk sarees, lehengas, and royal sherwanis.' },
          { event: 'Reception', colors: 'Champagne · Plum · Midnight', swatch: '#4a1d34', note: 'Formal Indo-western, bandhgalas, or timeless evening attire.' },
        ],
        itemFields: [
          { name: 'event', label: 'Ceremony', type: 'text', required: true },
          { name: 'colors', label: 'Color Names', type: 'text', required: true },
          { name: 'swatch', label: 'Hex Color', type: 'text' },
          { name: 'note', label: 'Attire Guidance', type: 'textarea' },
        ],
      },
      { name: 'venue_name', label: 'Palace / Venue Name', type: 'text', required: true, default: 'Surya Vilas Heritage Palace', section: 'venue' },
      { name: 'venue_address', label: 'Venue Address', type: 'textarea', default: 'Amer Road, Pink City, Jaipur, Rajasthan 302002', section: 'venue' },
      { name: 'maps_url', label: 'Google Maps URL', type: 'url', placeholder: 'https://maps.google.com/...', default: 'https://maps.google.com', section: 'venue' },
      { name: 'hospitality_note', label: 'Hospitality & Stay Note', type: 'text', default: 'Airport transfers from Jaipur International Airport (35 mins) and suite rooms are arranged for all outstation guests.', section: 'venue' },
      {
        name: 'faqs',
        label: 'Guest Travel & FAQ',
        type: 'repeatable',
        section: 'faq',
        itemLabel: 'Question',
        default: [
          { q: 'How do I reach the wedding venue from the airport?', a: 'Surya Vilas Heritage Palace is approximately 35 minutes from Jaipur International Airport (JAI). Dedicated family shuttles will operate every hour on Feb 12.' },
          { q: 'Are vegetarian and Jain food options available?', a: 'Yes — all ceremonies feature pure vegetarian menus, with a dedicated Jain counter (without onion or garlic) prepared fresh for every meal.' },
          { q: 'What is the weather like in Jaipur in February?', a: 'Days are warm and sunny (22°C–25°C), while evenings turn pleasantly cool (10°C–13°C). We recommend bringing a light shawl or stole for outdoor night events.' },
          { q: 'Is accommodation provided at the palace?', a: 'Rooms have been reserved inside the palace and adjacent heritage wing. Please share your arrival flight/train details in the RSVP note so our hospitality desk can confirm check-in.' },
        ],
        itemFields: [
          { name: 'q', label: 'Question', type: 'text', required: true },
          { name: 'a', label: 'Answer', type: 'textarea', required: true },
        ],
      },
      { name: 'show_rsvp', label: 'Enable RSVP & Blessings Form', type: 'checkbox', default: true, section: 'rsvp' },
      { name: 'rsvp_deadline', label: 'RSVP Deadline', type: 'date', default: '2027-01-20', section: 'rsvp', condition: { field: 'show_rsvp', equals: true } },
      { name: 'contact_email', label: 'Family Contact Email', type: 'email', default: 'ananya.rohan.vivah@example.com', section: 'rsvp' },
      { name: 'contact_phone', label: 'Family Phone / WhatsApp', type: 'text', default: '+91 98290 00000', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Invocation & Hero', defaultEnabled: true },
      { id: 'countdown', label: 'Muhurat Countdown', optional: true, defaultEnabled: true },
      { id: 'families', label: 'Family Blessings', optional: true, defaultEnabled: true },
      { id: 'story', label: 'Our Journey & Timeline', optional: true, defaultEnabled: true },
      { id: 'schedule', label: 'Wedding Ceremonies', optional: true, defaultEnabled: true },
      { id: 'attire', label: 'Dress Code Palette', optional: true, defaultEnabled: true },
      { id: 'gallery', label: 'Moments Gallery', optional: true, defaultEnabled: true },
      { id: 'venue', label: 'Venue & Muhurat', defaultEnabled: true },
      { id: 'faq', label: 'Travel & Guest FAQ', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP & Ashirwad', optional: true, defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'countdown', 'timeline', 'gallery-lightbox', 'faq-accordion', 'calendar-ics', 'rsvp-form'],
    defaultTheme: {
      primaryColor: '#7f1d1d',
      secondaryColor: '#c27803',
      backgroundColor: '#fdf8f2',
      surfaceColor: '#f6eadb',
      textColor: '#2b1d14',
      mutedTextColor: '#6f5948',
      buttonTextColor: '#fffbf5',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 8,
      sectionSpacing: 'normal',
    },
  },
  assets: [LOCAL_ASSETS.hinduMandap, LOCAL_ASSETS.hinduDiya, LOCAL_ASSETS.weddingHero],
  renderHtml: (ctx) => {
    const invocation = str(ctx.data.invocation, '॥ श्री गणेशाय नमः ॥');
    const p1 = str(ctx.data.partner_one, 'Ananya');
    const p2 = str(ctx.data.partner_two, 'Rohan');
    const tagline = str(ctx.data.tagline);
    const rawDate = str(ctx.data.wedding_date);
    const dateLabel = formatReadableDate(rawDate);
    const heroImg = ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.hinduMandap);
    const venueImg = ctx.resolveImage(ctx.data.venue_image, LOCAL_ASSETS.hinduDiya);
    const thirdImg = ctx.resolveImage(ctx.data.gallery_three, LOCAL_ASSETS.weddingHero);
    const showPetals = bool(ctx.data.show_petals, true);
    const showRsvp = bool(ctx.data.show_rsvp, true);
    const events = list(ctx.data.events);
    const milestones = list(ctx.data.milestones);
    const dressNotes = list(ctx.data.dress_notes);
    const faqs = list(ctx.data.faqs);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'hw-hero')}>
        ${showPetals ? PETALS_HTML : ''}
        <div class="hw-hero-bg-mandala">${MANDALA_SVG}</div>
        <nav class="hw-top-nav" aria-label="Section links">
          <a href="#families">Families</a>
          <a href="#story">Our Story</a>
          <a href="#schedule">Ceremonies</a>
          <a href="#venue">Venue</a>
          <a href="#rsvp">RSVP</a>
        </nav>
        <div class="hw-hero-inner">
          <div class="hw-invocation hw-enter" style="--d:0.05s">
            ${DIYA_SVG}
            <span>${ctx.escapeHtml(invocation)}</span>
            ${DIYA_SVG}
          </div>
          <p class="hw-kicker hw-enter" style="--d:0.16s">Shubh Vivah · ${ctx.escapeHtml(dateLabel)}</p>
          <h1 class="hw-names hw-enter" style="--d:0.28s">
            <span class="hw-name">${ctx.escapeHtml(p1)}</span>
            <span class="hw-sang">&amp;</span>
            <span class="hw-name">${ctx.escapeHtml(p2)}</span>
          </h1>
          <div class="hw-enter" style="--d:0.4s">${DIVIDER_SVG}</div>
          <p class="hw-tagline hw-enter" style="--d:0.5s">${ctx.escapeHtml(tagline)}</p>
          <div class="hw-hero-actions hw-enter" style="--d:0.6s">
            <a href="#rsvp" class="hw-btn">Send RSVP &amp; Blessings</a>
            <a href="#schedule" class="hw-btn-outline">View Ceremonies</a>
            ${rawDate ? `<button type="button" class="hw-btn-ghost" data-ics-title="${ctx.escapeAttr(`${p1} & ${p2} — Shubh Vivah`)}" data-ics-date="${ctx.escapeAttr(rawDate)}" data-ics-location="${ctx.escapeAttr(str(ctx.data.venue_name))}">Save to Calendar</button>` : ''}
          </div>
        </div>
        ${
          heroImg
            ? `<div class="hw-arch-frame hw-enter" style="--d:0.42s">
          <div class="hw-arch-inner">
            <img class="hw-parallax" data-lightbox src="${ctx.escapeAttr(heroImg)}" alt="${ctx.escapeAttr(`${p1} and ${p2} royal Hindu wedding mandap`)}" />
          </div>
        </div>`
            : ''
        }
      </header>`);
    }

    if (ctx.isSectionEnabled('countdown') && rawDate) {
      parts.push(`<section ${secAttr(ctx, 'countdown', 'hw-countdown-sec')}>
        <div class="hw-container hw-reveal">
          <p class="hw-mini-heading">Counting Down to the Shubh Muhurat</p>
          <div class="hw-countdown" data-countdown="${ctx.escapeAttr(rawDate)}">
            <div class="hw-cd-box"><span data-unit="days">--</span><small>Days</small></div>
            <div class="hw-cd-box"><span data-unit="hours">--</span><small>Hours</small></div>
            <div class="hw-cd-box"><span data-unit="minutes">--</span><small>Minutes</small></div>
            <div class="hw-cd-box"><span data-unit="seconds">--</span><small>Seconds</small></div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('families')) {
      parts.push(`<section ${secAttr(ctx, 'families', 'hw-section hw-surface')}>
        <div class="hw-container hw-reveal">
          <div class="hw-section-head">
            <p class="hw-sub-kicker">With the Blessings of Our Elders</p>
            <h2>Two Families Unite</h2>
            ${DIVIDER_SVG}
          </div>
          <div class="hw-family-grid">
            <div class="hw-family-card hw-reveal" style="--stagger:0.08s">
              <span class="hw-role-label">Bride&rsquo;s Family · Vadhu Paksh</span>
              <h3>${ctx.escapeHtml(p1)}</h3>
              <p>${ctx.escapeHtml(str(ctx.data.bride_parents))}</p>
            </div>
            <div class="hw-family-emblem" aria-hidden="true">${MANDALA_SVG}</div>
            <div class="hw-family-card hw-reveal" style="--stagger:0.18s">
              <span class="hw-role-label">Groom&rsquo;s Family · Var Paksh</span>
              <h3>${ctx.escapeHtml(p2)}</h3>
              <p>${ctx.escapeHtml(str(ctx.data.groom_parents))}</p>
            </div>
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('story')) {
      parts.push(`<section ${secAttr(ctx, 'story', 'hw-section')}>
        <div class="hw-container">
          <div class="hw-narrow hw-reveal">
            <p class="hw-sub-kicker">Ek Nayi Shuruaat</p>
            <h2>${ctx.escapeHtml(str(ctx.data.story_heading, 'Our Journey Together'))}</h2>
            ${DIVIDER_SVG}
            <p class="hw-prose">${ctx.escapeHtml(str(ctx.data.story_body))}</p>
          </div>
          ${
            milestones.length > 0
              ? `<div class="hw-timeline">
            ${milestones
              .map(
                (m, i) => `<article class="hw-tl-item hw-reveal ${i % 2 === 1 ? 'is-right' : ''}" style="--stagger:${(i * 0.08).toFixed(2)}s">
              <span class="hw-tl-dot" aria-hidden="true"></span>
              <div class="hw-tl-card">
                <span class="hw-tl-year">${ctx.escapeHtml(m.year)}</span>
                <h3>${ctx.escapeHtml(m.title)}</h3>
                <p>${ctx.escapeHtml(m.detail)}</p>
              </div>
            </article>`
              )
              .join('')}
          </div>`
              : ''
          }
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('schedule') && events.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'schedule', 'hw-section hw-surface')}>
        <div class="hw-container">
          <div class="hw-section-head hw-reveal">
            <p class="hw-sub-kicker">Celebrations &amp; Rituals</p>
            <h2>Wedding Ceremonies</h2>
            ${DIVIDER_SVG}
          </div>
          <div class="hw-ceremony-grid">
            ${events
              .map(
                (ev, i) => `<article class="hw-ceremony-card hw-reveal" style="--stagger:${(i * 0.06).toFixed(2)}s">
              <div class="hw-ceremony-top">
                <span class="hw-ceremony-idx">0${i + 1}</span>
                <span class="hw-ceremony-time">${ctx.escapeHtml(ev.day || ev.time)}</span>
              </div>
              <h3>${ctx.escapeHtml(ev.title)}</h3>
              ${ev.detail ? `<p class="hw-ceremony-desc">${ctx.escapeHtml(ev.detail)}</p>` : ''}
              ${ev.attire ? `<p class="hw-ceremony-attire"><strong>Attire:</strong> ${ctx.escapeHtml(ev.attire)}</p>` : ''}
            </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('attire') && dressNotes.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'attire', 'hw-section')}>
        <div class="hw-container">
          <div class="hw-section-head hw-reveal">
            <p class="hw-sub-kicker">Festive Styling Guide</p>
            <h2>Dress Code &amp; Color Palette</h2>
            ${DIVIDER_SVG}
          </div>
          <div class="hw-attire-grid">
            ${dressNotes
              .map(
                (d, i) => `<div class="hw-attire-card hw-reveal" style="--stagger:${(i * 0.07).toFixed(2)}s">
              <span class="hw-swatch" style="background:${ctx.escapeAttr(str(d.swatch, '#c27803'))}" aria-hidden="true"></span>
              <h3>${ctx.escapeHtml(d.event)}</h3>
              <p class="hw-attire-colors">${ctx.escapeHtml(d.colors)}</p>
              <p class="hw-attire-note">${ctx.escapeHtml(d.note)}</p>
            </div>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('gallery')) {
      const photos = [
        { src: heroImg, alt: 'Royal wedding mandap adorned with marigolds', caption: 'The Sacred Mandap' },
        { src: venueImg, alt: 'Brass diyas and glowing festive lamps', caption: 'Evening Aarti & Diyas' },
        { src: thirdImg, alt: 'Floral arches and wedding decorations', caption: 'Courtyard Florals' },
      ].filter((p) => Boolean(p.src));
      if (photos.length > 0) {
        parts.push(`<section ${secAttr(ctx, 'gallery', 'hw-section hw-surface')}>
          <div class="hw-container">
            <div class="hw-section-head hw-reveal">
              <p class="hw-sub-kicker">A Glimpse of the Celebrations</p>
              <h2>Palace &amp; Moments</h2>
              ${DIVIDER_SVG}
            </div>
            <div class="hw-gallery-grid">
              ${photos
                .map(
                  (ph, i) => `<figure class="hw-gallery-item hw-reveal" style="--stagger:${(i * 0.08).toFixed(2)}s">
                <div class="hw-gallery-img-wrap">
                  <img data-lightbox src="${ctx.escapeAttr(ph.src)}" alt="${ctx.escapeAttr(ph.alt)}" />
                </div>
                <figcaption>${ctx.escapeHtml(ph.caption)}</figcaption>
              </figure>`
                )
                .join('')}
            </div>
          </div>
        </section>`);
      }
    }

    if (ctx.isSectionEnabled('venue')) {
      parts.push(`<section ${secAttr(ctx, 'venue', 'hw-section')}>
        <div class="hw-container hw-venue-grid">
          <div class="hw-venue-copy hw-reveal">
            <p class="hw-sub-kicker">Venue &amp; Muhurat</p>
            <h2>${ctx.escapeHtml(str(ctx.data.venue_name))}</h2>
            <p class="hw-venue-addr">${ctx.escapeHtml(str(ctx.data.venue_address))}</p>
            ${ctx.data.muhurat_time ? `<p class="hw-muhurat"><strong>Shubh Muhurat:</strong> ${ctx.escapeHtml(ctx.data.muhurat_time)}</p>` : ''}
            ${ctx.data.hospitality_note ? `<p class="hw-muted">${ctx.escapeHtml(ctx.data.hospitality_note)}</p>` : ''}
            <div class="hw-venue-actions">
              ${ctx.data.maps_url ? `<a class="hw-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">Open Directions in Google Maps &rarr;</a>` : ''}
            </div>
          </div>
          ${
            venueImg
              ? `<div class="hw-venue-media hw-reveal" style="--stagger:0.15s">
            <img data-lightbox src="${ctx.escapeAttr(venueImg)}" alt="Glowing brass diyas and marigold petals" />
          </div>`
              : ''
          }
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('faq') && faqs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faq', 'hw-section hw-surface')}>
        <div class="hw-narrow">
          <div class="hw-section-head hw-reveal">
            <p class="hw-sub-kicker">Travel &amp; Hospitality</p>
            <h2>Guest Information &amp; FAQ</h2>
            ${DIVIDER_SVG}
          </div>
          <div class="hw-faq-list">
            ${faqs
              .map(
                (item, i) => `<details class="hw-faq-item hw-reveal" style="--stagger:${(i * 0.06).toFixed(2)}s" ${i === 0 ? 'open' : ''}>
              <summary><span>${ctx.escapeHtml(item.q)}</span><span class="hw-faq-plus" aria-hidden="true">+</span></summary>
              <div class="wc-faq-body hw-faq-ans">${ctx.escapeHtml(item.a)}</div>
            </details>`
              )
              .join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rsvp') && showRsvp) {
      parts.push(`<section ${secAttr(ctx, 'rsvp', 'hw-section hw-rsvp-sec')}>
        <div class="hw-narrow hw-reveal">
          <div class="hw-rsvp-card">
            <div class="hw-rsvp-head">
              ${DIYA_SVG}
              <h2>RSVP &amp; Ashirwad</h2>
              ${DIYA_SVG}
            </div>
            ${ctx.data.rsvp_deadline ? `<p class="hw-muted hw-center">Kindly confirm your presence by ${ctx.escapeHtml(formatReadableDate(ctx.data.rsvp_deadline))}.</p>` : ''}
            <form class="hw-form" id="hwRsvpForm">
              <label>Full Name<input type="text" name="guest" required placeholder="Your full name or family name" /></label>
              <div class="hw-form-row">
                <label>Attendance
                  <select name="status">
                    <option value="attending">Joyfully Attending</option>
                    <option value="declining">Sending Warm Blessings</option>
                  </select>
                </label>
                <label>Guests<input type="number" name="count" min="1" max="15" value="2" /></label>
              </div>
              <label>Blessings / Note for the Couple<textarea name="notes" rows="2" placeholder="Optional wishes, dietary notes, or arrival details"></textarea></label>
              <button type="submit" class="hw-btn hw-btn-full">Confirm Attendance</button>
              <p class="hw-form-msg" id="hwRsvpMsg" aria-live="polite"></p>
            </form>
            ${
              ctx.data.contact_email || ctx.data.contact_phone
                ? `<p class="hw-host-contact">
              Family Contact: ${ctx.data.contact_phone ? `<span>${ctx.escapeHtml(ctx.data.contact_phone)}</span>` : ''}
              ${ctx.data.contact_email && ctx.data.contact_phone ? ' · ' : ''}
              ${ctx.data.contact_email ? `<a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(ctx.data.contact_email)}</a>` : ''}
            </p>`
                : ''
            }
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'hw-footer')}>
        <p class="hw-footer-verse">शुभम करोति कल्याणम आरोग्यम धन संपदा</p>
        <p class="hw-footer-names">${ctx.escapeHtml(p1)} &amp; ${ctx.escapeHtml(p2)}${dateLabel ? ` · ${ctx.escapeHtml(dateLabel)}` : ''}</p>
        <p class="hw-footer-sub">We cannot wait to celebrate together with love, music, and blessings.</p>
      </footer>`);
    }

    return parts.join('\n');
  },
  css: `
@keyframes hwFadeRise {
  from { opacity: 0; transform: translate3d(0, 26px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes hwMandalaSpin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
@keyframes hwSlowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes hwPetalFall {
  0% { transform: translate3d(0, -10%, 0) rotate(var(--rot)); opacity: 0; }
  12% { opacity: 0.85; }
  50% { transform: translate3d(28px, 460px, 0) rotate(calc(var(--rot) + 180deg)); opacity: 0.78; }
  88% { opacity: 0.65; }
  100% { transform: translate3d(-18px, 980px, 0) rotate(calc(var(--rot) + 360deg)); opacity: 0; }
}
@keyframes hwFlameFlicker {
  0%, 100% { transform: scaleY(1) translateY(0); opacity: 1; }
  50% { transform: scaleY(1.1) translateY(-0.6px); opacity: 0.88; }
}
@keyframes hwShimmer {
  0%, 100% { opacity: 0.72; transform: scaleX(0.95); }
  50% { opacity: 1; transform: scaleX(1.04); }
}
@keyframes hwTickPop {
  0% { transform: translateY(-5px) scale(0.92); opacity: 0.55; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes hwPulseRing {
  0%, 100% { box-shadow: 0 0 0 0 rgba(194, 120, 3, 0.45); }
  50% { box-shadow: 0 0 0 7px rgba(194, 120, 3, 0); }
}
@keyframes hwBurstFall {
  0% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); opacity: 1; }
  100% { transform: translate3d(var(--bx), var(--by), 0) rotate(420deg) scale(0.6); opacity: 0; }
}

.hw-enter {
  opacity: 0;
  animation: hwFadeRise 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--d, 0s);
}
.hw-reveal {
  opacity: 0;
  transform: translate3d(0, 24px, 0);
  transition: opacity 0.72s cubic-bezier(0.16, 1, 0.3, 1), transform 0.72s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: var(--stagger, 0s);
}
.hw-reveal.is-visible, .hw-reveal.vis, .hw-reveal.wc-in-view {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.hw-hero {
  position: relative;
  overflow: hidden;
  padding: 1.5rem 1.25rem 3.5rem;
  text-align: center;
  background: radial-gradient(circle at 50% 24%, rgba(194, 120, 3, 0.14) 0%, transparent 56%), var(--wc-bg);
  border-bottom: 1px solid rgba(194, 120, 3, 0.22);
}
.hw-top-nav {
  position: relative;
  z-index: 3;
  display: flex;
  justify-content: center;
  gap: 1.65rem;
  flex-wrap: wrap;
  padding: 0.75rem 1rem 2rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--wc-muted);
}
.hw-top-nav a {
  text-decoration: none;
  padding-bottom: 3px;
  border-bottom: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.hw-top-nav a:hover { color: var(--wc-primary); border-color: var(--wc-secondary); }
.hw-hero-bg-mandala {
  position: absolute;
  top: 24%;
  left: 50%;
  width: min(760px, 120vw);
  height: min(760px, 120vw);
  color: var(--wc-secondary);
  opacity: 0.14;
  pointer-events: none;
  z-index: 0;
  animation: hwMandalaSpin 95s linear infinite;
}
.hw-hero-bg-mandala svg { width: 100%; height: 100%; }

.hw-petals {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}
.hw-petal {
  position: absolute;
  top: 0;
  left: var(--x);
  width: 11px;
  height: 15px;
  border-radius: 75% 15% 75% 25%;
  opacity: 0;
  animation: hwPetalFall var(--dur) linear infinite;
  animation-delay: var(--del);
}
.hw-petal-0 { background: linear-gradient(135deg, #f59e0b, #d97706); }
.hw-petal-1 { background: linear-gradient(135deg, #b91c1c, #7f1d1d); }
.hw-petal-2 { background: linear-gradient(135deg, #fb923c, #ea580c); width: 9px; height: 12px; }

.hw-hero-inner { position: relative; z-index: 2; max-width: 780px; margin: 0 auto 2.75rem; }
.hw-invocation { display: inline-flex; align-items: center; gap: 0.65rem; font-size: 0.98rem; font-weight: 600; letter-spacing: 0.06em; color: var(--wc-primary); margin-bottom: 1rem; }
.hw-diya-icon { width: 24px; height: 24px; color: var(--wc-primary); flex-shrink: 0; }
.hw-flame { transform-origin: 16px 14px; animation: hwFlameFlicker 1.9s ease-in-out infinite; }
.hw-flame-inner { transform-origin: 16px 14px; animation: hwFlameFlicker 1.4s ease-in-out infinite reverse; }
.hw-kicker { font-size: 0.78rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--wc-secondary); margin-bottom: 0.85rem; }
.hw-names { display: flex; flex-direction: column; align-items: center; gap: 0.12rem; font-size: clamp(2.5rem, 6.2vw, 4.75rem); font-weight: 400; line-height: 1.06; color: var(--wc-primary); margin-bottom: 1rem; }
.hw-sang { font-style: italic; font-size: 0.62em; color: var(--wc-secondary); }
.hw-tagline { font-size: 1.05rem; line-height: 1.68; color: var(--wc-muted); max-width: 560px; margin: 0 auto 2rem; }
.hw-hero-actions { display: flex; align-items: center; justify-content: center; gap: 0.8rem; flex-wrap: wrap; }
.hw-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 2rem; border: 1px solid var(--wc-primary); border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 500; text-decoration: none; cursor: pointer; letter-spacing: 0.03em; transition: transform 0.22s ease, opacity 0.22s ease; }
.hw-btn:hover { opacity: 0.9; transform: translateY(-2px); }
.hw-btn-outline { display: inline-block; background: transparent; color: var(--wc-primary); padding: 0.85rem 1.7rem; border: 1px solid rgba(127, 29, 29, 0.35); border-radius: var(--wc-radius); font-size: 0.9rem; font-weight: 500; text-decoration: none; transition: background-color 0.2s ease, transform 0.2s ease; }
.hw-btn-outline:hover { background: rgba(127, 29, 29, 0.06); transform: translateY(-2px); }
.hw-btn-ghost { background: transparent; border: none; color: var(--wc-secondary); font: inherit; font-size: 0.86rem; font-weight: 600; cursor: pointer; padding: 0.85rem 1rem; border-bottom: 1px solid rgba(194, 120, 3, 0.45); transition: transform 0.2s ease; }
.hw-btn-ghost:hover { transform: translateY(-2px); }
.hw-btn-full { width: 100%; }

.hw-divider { display: flex; align-items: center; justify-content: center; gap: 0.75rem; max-width: 240px; margin: 1rem auto 1.35rem; color: var(--wc-secondary); }
.hw-div-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, currentColor); animation: hwShimmer 4s ease-in-out infinite; }
.hw-div-line:last-child { background: linear-gradient(90deg, currentColor, transparent); }
.hw-div-motif { width: 34px; height: 14px; flex-shrink: 0; }

.hw-arch-frame { position: relative; z-index: 2; max-width: 980px; margin: 0 auto; padding: 10px; border: 1px solid rgba(194, 120, 3, 0.48); border-radius: 160px 160px var(--wc-radius) var(--wc-radius); background: var(--wc-surface); }
.hw-arch-inner { overflow: hidden; border-radius: 150px 150px calc(var(--wc-radius) * 0.8) calc(var(--wc-radius) * 0.8); aspect-ratio: 16 / 9; }
.hw-arch-inner img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.04); transition: transform 0.4s ease; }

.hw-container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
.hw-narrow { max-width: 720px; margin: 0 auto; padding: 0 1.5rem; text-align: center; }
.hw-section { padding: var(--wc-space) 0; }
.hw-surface { background: var(--wc-surface); }
.hw-section-head { text-align: center; margin-bottom: 2.75rem; }
.hw-sub-kicker { font-size: 0.76rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--wc-secondary); margin-bottom: 0.5rem; }
.hw-section h2 { font-size: clamp(1.85rem, 3.8vw, 2.75rem); font-weight: 400; color: var(--wc-primary); }
.hw-prose { font-size: 1.06rem; line-height: 1.9; color: var(--wc-muted); }

.hw-countdown-sec { padding: 2.75rem 0; background: var(--wc-primary); color: #fffbf5; text-align: center; }
.hw-mini-heading { font-size: 0.78rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(255, 237, 213, 0.88); margin-bottom: 1.35rem; font-weight: 600; }
.hw-countdown { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 680px; margin: 0 auto; padding: 0 1rem; }
.hw-cd-box { padding: 1rem 0.5rem; border: 1px solid rgba(251, 191, 36, 0.32); border-radius: var(--wc-radius); background: rgba(0, 0, 0, 0.14); transition: transform 0.25s ease; }
.hw-cd-box:hover { transform: translateY(-3px); }
.hw-cd-box span { display: block; font-family: var(--wc-font-heading); font-size: clamp(1.8rem, 4.2vw, 2.85rem); color: #fde68a; font-variant-numeric: tabular-nums; }
.hw-cd-box span.hw-tick { animation: hwTickPop 0.35s ease; }
.hw-cd-box small { font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(255, 251, 245, 0.78); }

.hw-family-grid { display: grid; grid-template-columns: 1fr 120px 1fr; gap: 2rem; align-items: center; text-align: center; }
.hw-family-card { padding: 2.2rem 1.75rem; border: 1px solid rgba(194, 120, 3, 0.28); border-radius: var(--wc-radius); background: var(--wc-bg); transition: transform 0.25s ease; }
.hw-family-card:hover { transform: translateY(-4px); }
.hw-role-label { display: block; font-size: 0.74rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; margin-bottom: 0.5rem; }
.hw-family-card h3 { font-size: 1.65rem; font-weight: 400; color: var(--wc-primary); margin-bottom: 0.65rem; }
.hw-family-card p { font-size: 0.94rem; color: var(--wc-muted); line-height: 1.65; }
.hw-family-emblem { width: 96px; height: 96px; margin: 0 auto; color: var(--wc-secondary); opacity: 0.5; animation: hwSlowSpin 60s linear infinite reverse; }
.hw-family-emblem svg { width: 100%; height: 100%; }

/* Alternating Story Timeline */
.hw-timeline { position: relative; max-width: 860px; margin: 3.25rem auto 0; padding: 1rem 0; }
.hw-timeline::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: rgba(194, 120, 3, 0.4); transform: translateX(-50%); }
.hw-tl-item { position: relative; width: 50%; padding: 0 2.5rem 2.25rem 0; text-align: right; }
.hw-tl-item.is-right { margin-left: 50%; padding: 0 0 2.25rem 2.5rem; text-align: left; }
.hw-tl-dot { position: absolute; top: 10px; right: -6px; width: 12px; height: 12px; border-radius: 50%; background: var(--wc-secondary); border: 2px solid var(--wc-bg); animation: hwPulseRing 2.8s ease-in-out infinite; }
.hw-tl-item.is-right .hw-tl-dot { right: auto; left: -6px; }
.hw-tl-card { padding: 1.5rem; background: var(--wc-surface); border: 1px solid rgba(194, 120, 3, 0.28); border-radius: var(--wc-radius); transition: transform 0.25s ease; }
.hw-tl-card:hover { transform: translateY(-3px); }
.hw-tl-year { font-family: "IBM Plex Mono", monospace; font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--wc-secondary); font-weight: 600; }
.hw-tl-card h3 { font-size: 1.32rem; font-weight: 400; color: var(--wc-primary); margin: 0.35rem 0 0.45rem; }
.hw-tl-card p { font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; }

.hw-ceremony-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.5rem; }
.hw-ceremony-card { background: var(--wc-bg); border: 1px solid rgba(194, 120, 3, 0.28); border-radius: var(--wc-radius); padding: 1.85rem 1.65rem; display: flex; flex-direction: column; gap: 0.65rem; transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease; }
.hw-ceremony-card:hover { transform: translateY(-5px); border-color: var(--wc-secondary); }
.hw-ceremony-top { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; padding-bottom: 0.65rem; border-bottom: 1px solid rgba(194, 120, 3, 0.18); }
.hw-ceremony-idx { font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--wc-secondary); font-weight: 600; }
.hw-ceremony-time { font-size: 0.8rem; font-weight: 600; color: var(--wc-primary); }
.hw-ceremony-card h3 { font-size: 1.38rem; font-weight: 400; color: var(--wc-text); }
.hw-ceremony-desc { font-size: 0.93rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.hw-ceremony-attire { font-size: 0.83rem; color: var(--wc-secondary); padding-top: 0.45rem; }

/* Dress Code Palette */
.hw-attire-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.35rem; }
.hw-attire-card { padding: 1.6rem; border: 1px solid rgba(194, 120, 3, 0.25); border-radius: var(--wc-radius); background: var(--wc-surface); transition: transform 0.25s ease; }
.hw-attire-card:hover { transform: translateY(-4px); }
.hw-swatch { display: block; width: 100%; height: 8px; border-radius: 999px; margin-bottom: 1.1rem; }
.hw-attire-card h3 { font-size: 1.28rem; font-weight: 400; color: var(--wc-primary); margin-bottom: 0.35rem; }
.hw-attire-colors { font-size: 0.8rem; font-weight: 600; color: var(--wc-secondary); margin-bottom: 0.55rem; }
.hw-attire-note { font-size: 0.9rem; color: var(--wc-muted); line-height: 1.6; }

/* Moments Gallery */
.hw-gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.hw-gallery-item { margin: 0; }
.hw-gallery-img-wrap { overflow: hidden; border-radius: var(--wc-radius); border: 1px solid rgba(194, 120, 3, 0.3); aspect-ratio: 4 / 3; background: var(--wc-bg); }
.hw-gallery-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1); }
.hw-gallery-item:hover img { transform: scale(1.06); }
.hw-gallery-item figcaption { text-align: center; font-size: 0.84rem; color: var(--wc-muted); margin-top: 0.65rem; font-style: italic; }

/* Venue */
.hw-venue-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center; }
.hw-venue-copy h2 { margin-bottom: 0.75rem; }
.hw-venue-addr { font-size: 1.04rem; color: var(--wc-text); margin-bottom: 1rem; }
.hw-muhurat { font-size: 0.95rem; color: var(--wc-primary); margin-bottom: 0.75rem; }
.hw-muted { color: var(--wc-muted); font-size: 0.94rem; }
.hw-center { text-align: center; margin-bottom: 1.25rem; }
.hw-link { display: inline-block; margin-top: 1.35rem; color: var(--wc-primary); font-weight: 600; font-size: 0.92rem; text-decoration: none; border-bottom: 1px solid var(--wc-primary); padding-bottom: 2px; }
.hw-venue-media { border-radius: var(--wc-radius); overflow: hidden; border: 1px solid rgba(194, 120, 3, 0.35); aspect-ratio: 4 / 3; }
.hw-venue-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.hw-venue-media:hover img { transform: scale(1.04); }

/* FAQ Accordion */
.hw-faq-list { text-align: left; border-top: 1px solid rgba(194, 120, 3, 0.28); }
.hw-faq-item { border-bottom: 1px solid rgba(194, 120, 3, 0.2); padding: 1.15rem 0; }
.hw-faq-item summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-family: var(--wc-font-heading); font-size: 1.16rem; color: var(--wc-text); }
.hw-faq-plus { font-family: var(--wc-font-body); font-size: 1.35rem; color: var(--wc-secondary); transition: transform 0.25s ease; flex-shrink: 0; }
.hw-faq-item[open] .hw-faq-plus { transform: rotate(45deg); }
.hw-faq-ans { padding-top: 0.7rem; font-size: 0.94rem; line-height: 1.72; color: var(--wc-muted); }

/* RSVP */
.hw-rsvp-sec { background: radial-gradient(circle at 50% 10%, rgba(194, 120, 3, 0.14), transparent 65%), var(--wc-bg); }
.hw-rsvp-card { position: relative; overflow: hidden; background: var(--wc-surface); border: 1px solid rgba(194, 120, 3, 0.38); border-radius: var(--wc-radius); padding: 2.5rem 2rem; }
.hw-rsvp-head { display: flex; align-items: center; justify-content: center; gap: 0.75rem; margin-bottom: 0.65rem; }
.hw-form { display: grid; gap: 1rem; text-align: left; margin-top: 1.5rem; }
.hw-form-row { display: grid; grid-template-columns: 1.5fr 0.7fr; gap: 1rem; }
.hw-form label { display: grid; gap: 0.38rem; font-size: 0.82rem; font-weight: 600; color: var(--wc-text); }
.hw-form input, .hw-form select, .hw-form textarea { width: 100%; padding: 0.75rem 0.9rem; border: 1px solid rgba(127, 29, 29, 0.22); border-radius: var(--wc-radius); background: #fffdfb; color: #2b1d14; font: inherit; font-size: 0.93rem; }
.hw-form input:focus, .hw-form select:focus, .hw-form textarea:focus { outline: 2px solid rgba(194, 120, 3, 0.45); border-color: var(--wc-secondary); }
.hw-form-msg { font-size: 0.9rem; color: var(--wc-primary); font-weight: 500; text-align: center; min-height: 1.3em; }
.hw-host-contact { margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid rgba(194, 120, 3, 0.18); font-size: 0.82rem; color: var(--wc-muted); }
.hw-host-contact a { color: var(--wc-primary); text-decoration: none; font-weight: 500; }

.hw-burst-petal { position: fixed; width: 10px; height: 14px; border-radius: 75% 15% 75% 25%; pointer-events: none; z-index: 60; animation: hwBurstFall 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

.hw-footer { padding: 3.25rem 1.5rem; background: var(--wc-primary); color: #fffbf5; text-align: center; }
.hw-footer-verse { font-size: 1.05rem; color: #fde68a; margin-bottom: 0.55rem; letter-spacing: 0.04em; }
.hw-footer-names { font-size: 0.9rem; color: rgba(255, 251, 245, 0.92); margin-bottom: 0.35rem; }
.hw-footer-sub { font-size: 0.82rem; color: rgba(255, 251, 245, 0.68); }

@media (max-width: 820px) {
  .hw-family-grid, .hw-venue-grid, .hw-form-row, .hw-gallery-grid { grid-template-columns: 1fr; }
  .hw-family-emblem { width: 64px; height: 64px; }
  .hw-countdown { grid-template-columns: repeat(2, 1fr); }
  .hw-timeline::before { left: 12px; }
  .hw-tl-item, .hw-tl-item.is-right { width: 100%; margin-left: 0; padding: 0 0 1.75rem 2.25rem; text-align: left; }
  .hw-tl-dot, .hw-tl-item.is-right .hw-tl-dot { left: 6px; right: auto; }
  .hw-arch-frame { border-radius: 100px 100px var(--wc-radius) var(--wc-radius); }
  .hw-arch-inner { border-radius: 92px 92px calc(var(--wc-radius) * 0.8) calc(var(--wc-radius) * 0.8); }
}

@media (prefers-reduced-motion: reduce) {
  .hw-enter, .hw-reveal, .hw-hero-bg-mandala, .hw-family-emblem,
  .hw-petal, .hw-flame, .hw-flame-inner, .hw-div-line, .hw-tl-dot {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .hw-petals { display: none; }
}
`,
  js: `
(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var raw = cd.getAttribute('data-countdown');
    var target = new Date(raw + 'T00:00:00').getTime();
    var last = {};
    function setUnit(unit, val) {
      var el = cd.querySelector('[data-unit="' + unit + '"]');
      if (!el) return;
      var txt = String(val).padStart(2, '0');
      if (last[unit] !== txt) {
        el.textContent = txt;
        if (!prefersReduced && last[unit] !== undefined) {
          el.classList.remove('hw-tick');
          void el.offsetWidth;
          el.classList.add('hw-tick');
        }
        last[unit] = txt;
      }
    }
    function update() {
      var diff = Math.max(0, target - Date.now());
      setUnit('days', Math.floor(diff / 86400000));
      setUnit('hours', Math.floor((diff % 86400000) / 3600000));
      setUnit('minutes', Math.floor((diff % 3600000) / 60000));
      setUnit('seconds', Math.floor((diff % 60000) / 1000));
    }
    update();
    setInterval(update, 1000);
  }

  var heroImg = document.querySelector('.hw-parallax');
  if (heroImg && !prefersReduced) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = Math.min(window.scrollY, 700);
          heroImg.style.transform = 'scale(1.06) translate3d(0,' + (y * 0.05).toFixed(1) + 'px,0)';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  function launchPetalBurst(originEl) {
    if (prefersReduced) return;
    var rect = originEl.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var colors = ['#f59e0b', '#ea580c', '#b91c1c', '#fbbf24', '#9f1239'];
    for (var i = 0; i < 28; i++) {
      var p = document.createElement('span');
      p.className = 'hw-burst-petal';
      var angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.35;
      var dist = 90 + Math.random() * 145;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--by', Math.sin(angle) * dist + 60 + 'px');
      document.body.appendChild(p);
      (function (node) { setTimeout(function () { node.remove(); }, 1550); })(p);
    }
  }

  var form = document.getElementById('hwRsvpForm');
  var msg = document.getElementById('hwRsvpMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="guest"]').value.trim();
      var status = form.querySelector('[name="status"]').value;
      var btn = form.querySelector('button[type="submit"]');
      if (btn) launchPetalBurst(btn);
      msg.textContent = status === 'attending'
        ? 'Dhanyavaad, ' + name + '! Your joyful presence is noted locally. Please confirm with the family contact to finalize seating.'
        : 'Dhanyavaad, ' + name + '. Thank you for sending your warm blessings and ashirwad to the couple.';
      form.reset();
    });
  }
})();
`,
};
