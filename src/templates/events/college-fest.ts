import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, secAttr, str } from '../helpers';

export const collegeFestTemplate: WebsiteTemplate = {
  manifest: {
    id: 'college-fest-001',
    name: 'College Fest',
    category: 'events',
    description: 'An energetic campus cultural and technical festival page with live countdown, event tracks, day-wise schedule, and organizer info.',
    version: '1.0.0',
    addedAt: '2026-10-22',
    style: 'bold',
    layout: 'centered',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#0f172a', surface: '#1e293b', primary: '#f59e0b', accent: '#38bdf8', text: '#f8fafc' },
    fields: [
      { name: 'fest_name', label: 'Festival Name', type: 'text', required: true, default: 'NOVA 2027', section: 'hero' },
      { name: 'college', label: 'College / University', type: 'text', default: 'National Institute of Design & Engineering', section: 'hero' },
      { name: 'tagline', label: 'Tagline', type: 'text', default: 'Three days of robotics, live music, design sprints, and campus theatre.', section: 'hero' },
      { name: 'start_date', label: 'Start Date', type: 'date', required: true, default: '2027-02-19', section: 'hero' },
      { name: 'tracks', label: 'Flagship Events', type: 'repeatable', section: 'events', itemLabel: 'Event', default: [
        { name: '24-Hour Buildathon', category: 'Tech', prize: '$2,500 Pool' },
        { name: 'Battle of Bands', category: 'Music', prize: 'Main Stage Slot' },
        { name: 'Short Film Screening', category: 'Media', prize: 'Best Director Award' },
      ], itemFields: [
        { name: 'name', label: 'Event Name', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'prize', label: 'Prize / Highlight', type: 'text' },
      ] },
      { name: 'venue', label: 'Campus Venue', type: 'text', default: 'Main Auditorium & Open Air Amphitheatre', section: 'contact' },
      { name: 'register_url', label: 'Registration URL', type: 'url', default: 'https://example.com', section: 'hero' },
      { name: 'contact_email', label: 'Organizer Email', type: 'email', default: 'fest@campus.edu', section: 'contact' },
    ],
    sections: [
      { id: 'hero', label: 'Festival Hero', defaultEnabled: true },
      { id: 'events', label: 'Flagship Events', defaultEnabled: true },
      { id: 'contact', label: 'Venue & Organizers', defaultEnabled: true },
    ],
    features: ['responsive', 'countdown', 'event-schedule', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#f59e0b',
      secondaryColor: '#38bdf8',
      backgroundColor: '#0f172a',
      surfaceColor: '#1e293b',
      textColor: '#f8fafc',
      mutedTextColor: '#cbd5e1',
      buttonTextColor: '#0f172a',
      headingFont: 'Geometric Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 12,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const name = str(ctx.data.fest_name, 'Campus Fest');
    const dateLabel = formatReadableDate(ctx.data.start_date);
    const tracks = list(ctx.data.tracks);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'cfst-hero wc-three-host')} data-wc-three-host>
        <div class="wc-three-mount" data-wc-three="festival-wave" aria-hidden="true"></div>
        <div class="cfst-scrim" aria-hidden="true"></div>
        <div class="cfst-wrap cfst-hero-inner">
          <p class="cfst-org">${ctx.escapeHtml(str(ctx.data.college))} · ${ctx.escapeHtml(dateLabel)}</p>
          <h1>${ctx.escapeHtml(name)}</h1>
          <p class="cfst-tag">${ctx.escapeHtml(str(ctx.data.tagline))}</p>
          ${ctx.data.start_date ? `<div class="cfst-cd" data-cd="${ctx.escapeAttr(ctx.data.start_date)}"><span data-u="d">--</span>d <span data-u="h">--</span>h <span data-u="m">--</span>m</div>` : ''}
          <a class="cfst-btn" href="${ctx.safeUrl(ctx.data.register_url)}" target="_blank" rel="noopener noreferrer">Register Pass</a>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('events') && tracks.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'events', 'cfst-sec cfst-surface')}>
        <div class="cfst-wrap">
          <h2>Flagship Events</h2>
          <div class="cfst-grid">
            ${tracks.map((t) => `<div class="cfst-card"><span>${ctx.escapeHtml(t.category)}</span><h3>${ctx.escapeHtml(t.name)}</h3><p>${ctx.escapeHtml(t.prize)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'cfst-footer')}>
        <div class="cfst-wrap cfst-foot">
          <div><strong>${ctx.escapeHtml(str(ctx.data.venue))}</strong></div>
          <a href="mailto:${ctx.escapeAttr(ctx.data.contact_email)}">${ctx.escapeHtml(str(ctx.data.contact_email))}</a>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.cfst-wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }
.cfst-hero { position: relative; min-height: min(86vh, 700px); display: flex; align-items: center; padding: calc(var(--wc-space) * 1.15) 0; text-align: center; background: radial-gradient(circle at 50% 35%, rgba(56,189,248,0.16), transparent 55%), var(--wc-bg); overflow: hidden; }
.cfst-scrim { position: absolute; inset: 0; background: radial-gradient(circle at 50% 45%, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.82) 100%); pointer-events: none; z-index: 1; }
.cfst-hero-inner { position: relative; z-index: 2; width: 100%; }
.cfst-org { color: var(--wc-secondary); font-weight: 600; font-size: 0.9rem; margin-bottom: 1rem; }
.cfst-hero h1 { font-size: clamp(3rem, 8vw, 6rem); font-weight: 800; letter-spacing: -0.04em; color: #fff; margin-bottom: 1rem; }
.cfst-tag { color: var(--wc-muted); font-size: 1.1rem; max-width: 560px; margin: 0 auto 2rem; }
.cfst-cd { font-family: "IBM Plex Mono", monospace; font-size: 1.5rem; color: var(--wc-primary); margin-bottom: 2rem; }
.cfst-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.95rem 2.2rem; border-radius: var(--wc-radius); font-weight: 700; text-decoration: none; }
.cfst-sec { padding: var(--wc-space) 0; }
.cfst-surface { background: var(--wc-surface); }
.cfst-sec h2 { font-size: 1.85rem; margin-bottom: 2rem; text-align: center; }
.cfst-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.cfst-card { background: var(--wc-bg); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--wc-radius); padding: 1.75rem; }
.cfst-card span { color: var(--wc-secondary); font-size: 0.8rem; font-weight: 600; }
.cfst-card h3 { font-size: 1.25rem; margin: 0.5rem 0; }
.cfst-card p { color: var(--wc-primary); font-family: "IBM Plex Mono", monospace; font-size: 0.88rem; }
.cfst-footer { padding: 2.5rem 0; border-top: 1px solid rgba(255,255,255,0.08); color: var(--wc-muted); font-size: 0.92rem; }
.cfst-foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.cfst-foot a { color: var(--wc-primary); text-decoration: none; }
@media (max-width: 740px) { .cfst-grid { grid-template-columns: 1fr; } }
`,
  js: `
(function () {
  var el = document.querySelector('[data-cd]');
  if (!el) return;
  var t = new Date(el.getAttribute('data-cd') + 'T00:00:00').getTime();
  function tick() {
    var diff = Math.max(0, t - Date.now());
    el.querySelector('[data-u="d"]').textContent = Math.floor(diff / 86400000);
    el.querySelector('[data-u="h"]').textContent = Math.floor((diff % 86400000) / 3600000);
    el.querySelector('[data-u="m"]').textContent = Math.floor((diff % 3600000) / 60000);
  }
  tick(); setInterval(tick, 30000);
})();
`,
};
