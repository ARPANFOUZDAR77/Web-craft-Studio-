import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, secAttr, str } from '../helpers';

export const birthdayModernTemplate: WebsiteTemplate = {
  manifest: {
    id: 'birthday-modern-001',
    name: 'Modern Birthday',
    category: 'invitations',
    description: 'A lively modern birthday invitation featuring bold typography, party highlights, venue map link, and quick RSVP confirmation.',
    version: '1.0.0',
    addedAt: '2026-10-03',
    style: 'bold',
    layout: 'split-hero',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#fffaf5', surface: '#ffefe1', primary: '#ea580c', accent: '#1e293b', text: '#1c1917' },
    fields: [
      { name: 'honoree', label: 'Honoree Name', type: 'text', required: true, default: 'Maya Lin', section: 'hero' },
      { name: 'milestone', label: 'Milestone / Headline', type: 'text', default: 'Turning 30!', section: 'hero' },
      { name: 'intro', label: 'Party Note', type: 'textarea', default: 'Good music, rooftop tacos, and a toast to a new decade. Come ready to laugh and celebrate.', section: 'hero' },
      { name: 'event_date', label: 'Party Date', type: 'date', required: true, default: '2027-04-24', section: 'details' },
      { name: 'event_time', label: 'Start Time', type: 'time', default: '19:00', section: 'details' },
      { name: 'venue', label: 'Venue', type: 'text', required: true, default: 'Skyline Loft & Patio', section: 'details' },
      { name: 'address', label: 'Address', type: 'text', default: '88 Mercer Street, 6th Floor, Portland', section: 'details' },
      { name: 'dress_code', label: 'Dress Code', type: 'text', default: 'Smart casual with a splash of color', section: 'details' },
      { name: 'highlights', label: 'Party Highlights', type: 'repeatable', section: 'highlights', itemLabel: 'Highlight', default: [
        { time: '7:00 PM', label: 'Doors Open & Mocktail Bar' },
        { time: '8:15 PM', label: 'Street Taco Dinner & Playlist' },
        { time: '9:30 PM', label: 'Cake Cutting & Photo Booth' },
      ], itemFields: [
        { name: 'time', label: 'Time', type: 'text', required: true },
        { name: 'label', label: 'Activity', type: 'text', required: true },
      ] },
      { name: 'maps_url', label: 'Maps Link', type: 'url', default: 'https://maps.google.com', section: 'details' },
      { name: 'host_contact', label: 'RSVP Phone or Email', type: 'text', default: 'maya.party@example.com', section: 'rsvp' },
    ],
    sections: [
      { id: 'hero', label: 'Hero Banner', defaultEnabled: true },
      { id: 'details', label: 'When & Where', defaultEnabled: true },
      { id: 'highlights', label: 'Evening Lineup', optional: true, defaultEnabled: true },
      { id: 'rsvp', label: 'RSVP Note', optional: true, defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'countdown', 'rsvp-form', 'maps-link', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#ea580c',
      secondaryColor: '#0f172a',
      backgroundColor: '#fffaf5',
      surfaceColor: '#ffefe1',
      textColor: '#1c1917',
      mutedTextColor: '#665b53',
      buttonTextColor: '#ffffff',
      headingFont: 'Geometric Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 16,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const honoree = str(ctx.data.honoree, 'Maya');
    const milestone = str(ctx.data.milestone, 'Birthday Celebration');
    const dateLabel = formatReadableDate(ctx.data.event_date);
    const items = list(ctx.data.highlights);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'bd-hero')}>
        <div class="bd-wrap bd-split">
          <div>
            <p class="bd-eyebrow">You&rsquo;re invited</p>
            <h1>${ctx.escapeHtml(honoree)} is ${ctx.escapeHtml(milestone)}</h1>
            <p class="bd-lead">${ctx.escapeHtml(str(ctx.data.intro))}</p>
            <a class="bd-cta" href="#rsvp">Save Your Spot</a>
          </div>
          <div class="bd-poster wc-three-host" data-wc-three-host>
            <div class="wc-three-mount wc-three-interactive" data-wc-three="confetti-sculpt" aria-hidden="true"></div>
            <div class="bd-poster-copy">
              <span class="bd-big-num">${ctx.escapeHtml((milestone.match(/\d+/) || ['30'])[0])}</span>
              <p>${ctx.escapeHtml(dateLabel)}</p>
            </div>
          </div>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('details')) {
      parts.push(`<section ${secAttr(ctx, 'details', 'bd-sec bd-surface')}>
        <div class="bd-wrap bd-grid-3">
          <div class="bd-info"><h3>Date &amp; Time</h3><p>${ctx.escapeHtml(dateLabel)}</p><p class="bd-muted">${ctx.escapeHtml(str(ctx.data.event_time, '7:00 PM'))}</p></div>
          <div class="bd-info"><h3>Venue</h3><p>${ctx.escapeHtml(str(ctx.data.venue))}</p><p class="bd-muted">${ctx.escapeHtml(str(ctx.data.address))}</p></div>
          <div class="bd-info"><h3>Dress Code</h3><p>${ctx.escapeHtml(str(ctx.data.dress_code, 'Come as you are'))}</p>${ctx.data.maps_url ? `<a class="bd-inline-link" href="${ctx.safeUrl(ctx.data.maps_url)}" target="_blank" rel="noopener noreferrer">View Map &rarr;</a>` : ''}</div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('highlights') && items.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'highlights', 'bd-sec')}>
        <div class="bd-wrap">
          <h2>Evening Lineup</h2>
          <div class="bd-lineup">
            ${items.map((it) => `<div class="bd-row"><span>${ctx.escapeHtml(it.time)}</span><strong>${ctx.escapeHtml(it.label)}</strong></div>`).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('rsvp')) {
      parts.push(`<section ${secAttr(ctx, 'rsvp', 'bd-sec bd-dark')}>
        <div class="bd-wrap bd-rsvp-box">
          <div>
            <h2>Are You In?</h2>
            <p>Drop a quick note to ${ctx.escapeHtml(str(ctx.data.host_contact, 'the host'))} or check in below.</p>
          </div>
          <form class="bd-form" id="bdForm">
            <input type="text" required placeholder="Your name" name="guest" />
            <button type="submit" class="bd-cta">Count Me In</button>
            <p id="bdMsg" class="bd-msg"></p>
          </form>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'bd-footer')}><p>Celebrating ${ctx.escapeHtml(honoree)} · ${ctx.escapeHtml(dateLabel)}</p></footer>`);
    }
    return parts.join('\n');
  },
  css: `
.bd-wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }
.bd-hero { padding: var(--wc-space) 0; }
.bd-split { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 3rem; align-items: center; }
.bd-eyebrow { font-weight: 700; color: var(--wc-primary); font-size: 0.9rem; margin-bottom: 0.75rem; }
.bd-hero h1 { font-size: clamp(2.4rem, 5.5vw, 4.2rem); font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1.25rem; }
.bd-lead { font-size: 1.1rem; color: var(--wc-muted); max-width: 48ch; margin-bottom: 2rem; }
.bd-cta { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.9rem 1.8rem; border-radius: var(--wc-radius); font-weight: 600; text-decoration: none; border: none; cursor: pointer; font-size: 0.95rem; }
.bd-poster { position: relative; aspect-ratio: 4/5; background: radial-gradient(circle at 50% 35%, #263449 0%, var(--wc-secondary) 75%); color: #fff; border-radius: var(--wc-radius); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 2rem; overflow: hidden; }
.bd-poster-copy { position: relative; z-index: 2; pointer-events: none; text-shadow: 0 8px 26px rgba(15,23,42,0.72); }
.bd-big-num { display: block; font-size: clamp(5rem, 12vw, 8.5rem); font-weight: 800; line-height: 1; color: #ffffff; }
.bd-poster p { margin-top: 0.75rem; font-size: 1rem; opacity: 0.94; font-weight: 600; letter-spacing: 0.04em; }
.bd-sec { padding: var(--wc-space) 0; }
.bd-surface { background: var(--wc-surface); }
.bd-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.bd-info h3 { font-size: 0.85rem; color: var(--wc-primary); font-weight: 700; margin-bottom: 0.5rem; }
.bd-info p { font-size: 1.05rem; font-weight: 600; }
.bd-muted { color: var(--wc-muted); font-weight: 400 !important; font-size: 0.95rem !important; margin-top: 0.25rem; }
.bd-inline-link { display: inline-block; margin-top: 0.75rem; color: var(--wc-primary); font-weight: 600; font-size: 0.9rem; }
.bd-sec h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 800; margin-bottom: 1.75rem; }
.bd-lineup { border-top: 2px solid var(--wc-text); }
.bd-row { display: grid; grid-template-columns: 140px 1fr; padding: 1.25rem 0; border-bottom: 1px solid rgba(0,0,0,0.1); gap: 1rem; font-size: 1.05rem; }
.bd-row span { color: var(--wc-primary); font-weight: 700; }
.bd-dark { background: var(--wc-secondary); color: #fff; }
.bd-dark p { color: rgba(255,255,255,0.8); }
.bd-rsvp-box { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; align-items: center; }
.bd-form { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.bd-form input { flex: 1; min-width: 200px; padding: 0.9rem 1rem; border-radius: var(--wc-radius); border: none; font: inherit; color: #111; }
.bd-msg { width: 100%; font-size: 0.9rem; color: #fdba74 !important; min-height: 1.2em; }
.bd-footer { padding: 2rem 1.5rem; text-align: center; font-size: 0.85rem; color: var(--wc-muted); }
@media (max-width: 760px) {
  .bd-split, .bd-grid-3, .bd-rsvp-box { grid-template-columns: 1fr; }
  .bd-poster { aspect-ratio: 16/9; }
}
`,
  js: `/* Form submission handled by global WebCraft form runtime (Forms & Bookings settings) */`,
};
