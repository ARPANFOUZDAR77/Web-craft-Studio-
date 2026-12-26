import { WebsiteTemplate } from '../../types';
import { formatReadableDate, list, secAttr, str } from '../helpers';

export const techConferenceTemplate: WebsiteTemplate = {
  manifest: {
    id: 'tech-conference-001',
    name: 'Tech Conference',
    category: 'events',
    description: 'A sleek engineering summit website with speaker directory, session schedule, venue details, and registration CTA.',
    version: '1.0.0',
    addedAt: '2026-10-25',
    style: 'minimal',
    layout: 'single-page',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#09090b', surface: '#18181b', primary: '#10b981', accent: '#f4f4f5', text: '#fafafa' },
    fields: [
      { name: 'event_name', label: 'Conference Name', type: 'text', required: true, default: 'LocalFirst Conf 2027', section: 'hero' },
      { name: 'subtitle', label: 'Theme', type: 'text', default: 'A one-day symposium on offline-first software, browsers, and resilient web apps.', section: 'hero' },
      { name: 'date', label: 'Event Date', type: 'date', required: true, default: '2027-05-14', section: 'hero' },
      { name: 'location', label: 'City & Venue', type: 'text', default: 'Civic Design Hall · Berlin', section: 'hero' },
      { name: 'speakers', label: 'Speakers', type: 'repeatable', section: 'speakers', itemLabel: 'Speaker', default: [
        { name: 'Elena Novak', topic: 'Designing Sync Engines That Last', org: 'SignalWorks' },
        { name: 'Kenji Sato', topic: 'Zero-Backend Web Tooling', org: 'Kite Studio' },
        { name: 'Priya Menon', topic: 'Fast Storage with IndexedDB', org: 'OpenWeb Labs' },
      ], itemFields: [
        { name: 'name', label: 'Speaker Name', type: 'text', required: true },
        { name: 'org', label: 'Company', type: 'text' },
        { name: 'topic', label: 'Talk Title', type: 'text', required: true },
      ] },
      { name: 'schedule', label: 'Agenda', type: 'repeatable', section: 'schedule', itemLabel: 'Session', default: [
        { time: '09:30', title: 'Opening Keynote & Coffee' },
        { time: '11:00', title: 'Browser Storage Internals Workshop' },
        { time: '14:00', title: 'Lightning Talks & Panel Q&A' },
        { time: '17:00', title: 'Closing Social' },
      ], itemFields: [
        { name: 'time', label: 'Time', type: 'text', required: true },
        { name: 'title', label: 'Session', type: 'text', required: true },
      ] },
      { name: 'register_url', label: 'Ticket / Registration Link', type: 'url', default: 'https://example.com', section: 'hero' },
    ],
    sections: [
      { id: 'hero', label: 'Summit Header', defaultEnabled: true },
      { id: 'speakers', label: 'Speakers', defaultEnabled: true },
      { id: 'schedule', label: 'Agenda', defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'event-schedule', 'speakers', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#10b981',
      secondaryColor: '#fafafa',
      backgroundColor: '#09090b',
      surfaceColor: '#18181b',
      textColor: '#fafafa',
      mutedTextColor: '#a1a1aa',
      buttonTextColor: '#09090b',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const name = str(ctx.data.event_name, 'Tech Conf');
    const speakers = list(ctx.data.speakers);
    const schedule = list(ctx.data.schedule);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'tc2-hero wc-three-host')} data-wc-three-host>
        <div class="wc-three-mount tc2-3d" data-wc-three="geodesic-core" aria-hidden="true"></div>
        <div class="tc2-scrim" aria-hidden="true"></div>
        <div class="tc2-wrap tc2-hero-inner">
          <p class="tc2-meta">${ctx.escapeHtml(formatReadableDate(ctx.data.date))} · ${ctx.escapeHtml(str(ctx.data.location))}</p>
          <h1>${ctx.escapeHtml(name)}</h1>
          <p class="tc2-sub">${ctx.escapeHtml(str(ctx.data.subtitle))}</p>
          <a class="tc2-btn" href="${ctx.safeUrl(ctx.data.register_url)}" target="_blank" rel="noopener noreferrer">Reserve Seat</a>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('speakers') && speakers.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'speakers', 'tc2-sec tc2-surface')}>
        <div class="tc2-wrap">
          <h2>Speakers</h2>
          <div class="tc2-grid">
            ${speakers.map((s) => `<div class="tc2-card"><h3>${ctx.escapeHtml(s.name)}</h3><span class="tc2-org">${ctx.escapeHtml(s.org)}</span><p>${ctx.escapeHtml(s.topic)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('schedule') && schedule.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'schedule', 'tc2-sec')}>
        <div class="tc2-wrap">
          <h2>Agenda</h2>
          <div class="tc2-agenda">
            ${schedule.map((item) => `<div class="tc2-row"><span>${ctx.escapeHtml(item.time)}</span><strong>${ctx.escapeHtml(item.title)}</strong></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'tc2-footer')}><div class="tc2-wrap">${ctx.escapeHtml(name)} · ${ctx.escapeHtml(str(ctx.data.location))}</div></footer>`);
    }
    return parts.join('\n');
  },
  css: `
.tc2-wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }
.tc2-hero { position: relative; min-height: min(82vh, 660px); display: flex; align-items: center; padding: calc(var(--wc-space) * 1.15) 0; border-bottom: 1px solid rgba(255,255,255,0.08); background: radial-gradient(circle at 75% 45%, rgba(16,185,129,0.14), transparent 48%), var(--wc-bg); overflow: hidden; }
.tc2-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.64) 48%, rgba(9,9,11,0.18) 100%); pointer-events: none; z-index: 1; }
.tc2-hero-inner { position: relative; z-index: 2; width: 100%; }
.tc2-meta { font-family: "IBM Plex Mono", monospace; font-size: 0.86rem; color: var(--wc-primary); margin-bottom: 1rem; }
.tc2-hero h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 700; letter-spacing: -0.03em; margin-bottom: 1rem; }
.tc2-sub { font-size: 1.1rem; color: var(--wc-muted); max-width: 58ch; margin-bottom: 2rem; }
.tc2-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.8rem; border-radius: var(--wc-radius); font-weight: 600; text-decoration: none; }
.tc2-sec { padding: var(--wc-space) 0; }
.tc2-surface { background: var(--wc-surface); }
.tc2-sec h2 { font-size: 1.65rem; margin-bottom: 1.75rem; }
.tc2-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
.tc2-card { border: 1px solid rgba(255,255,255,0.1); padding: 1.5rem; border-radius: var(--wc-radius); background: var(--wc-bg); }
.tc2-org { display: block; font-size: 0.82rem; color: var(--wc-primary); margin: 0.25rem 0 0.75rem; }
.tc2-card p { color: var(--wc-muted); font-size: 0.94rem; }
.tc2-row { display: grid; grid-template-columns: 100px 1fr; gap: 1rem; padding: 1.2rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
.tc2-row span { font-family: "IBM Plex Mono", monospace; color: var(--wc-primary); }
.tc2-footer { padding: 2rem 0; border-top: 1px solid rgba(255,255,255,0.08); color: var(--wc-muted); font-size: 0.88rem; }
@media (max-width: 740px) { .tc2-grid { grid-template-columns: 1fr; } }
`,
  js: `/* Tech conference */`,
};
