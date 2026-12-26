import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const indieMusicianTemplate: WebsiteTemplate = {
  manifest: {
    id: 'indie-musician-001',
    name: 'Indie Artist & Music EPK',
    category: 'creative',
    description: 'Atmospheric dark press kit for musicians and bands featuring album showcase, interactive tracklist preview, tour dates, and booking details.',
    style: 'dark',
    layout: 'split-hero',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'schedule', 'contact-form', '3d-webgl'],
    threejs: true,
    thumbnailImage: LOCAL_ASSETS.musicStudio,
    thumbnailPalette: {
      bg: '#141512',
      surface: '#1F201B',
      primary: '#D49A52',
      accent: '#8FA07B',
      text: '#F2EFE8',
    },
    defaultTheme: {
      primaryColor: '#D49A52',
      secondaryColor: '#8FA07B',
      backgroundColor: '#141512',
      surfaceColor: '#1F201B',
      textColor: '#F2EFE8',
      mutedTextColor: '#A8A496',
      buttonTextColor: '#141512',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Artist Hero', defaultEnabled: true },
      { id: 'tracks', label: 'Featured Tracks', defaultEnabled: true },
      { id: 'tour', label: 'Tour Dates', optional: true, defaultEnabled: true },
      { id: 'bio', label: 'Press Bio', optional: true, defaultEnabled: true },
      { id: 'booking', label: 'Booking & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'artist_name', label: 'Artist / Band Name', type: 'text', required: true, section: 'hero', default: 'Alder & Pine' },
      { name: 'album_label', label: 'Release Line', type: 'text', section: 'hero', default: 'New LP · Late Tungsten' },
      { name: 'tagline', label: 'Hero Tagline', type: 'textarea', section: 'hero', default: 'Acoustic folk and warm analog tape recordings written between coastal rainstorms and midnight rehearsals.' },
      { name: 'hero_image', label: 'Studio Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.musicStudio },
      {
        name: 'tracks',
        label: 'Tracklist',
        type: 'repeatable',
        section: 'tracks',
        itemLabel: 'Track',
        itemFields: [
          { name: 'title', label: 'Track Title', type: 'text', required: true, default: 'Track Name' },
          { name: 'duration', label: 'Duration', type: 'text', default: '3:42' },
          { name: 'note', label: 'Production Note', type: 'text', default: 'Acoustic guitar, upright bass, tape echo' },
        ],
        default: [
          { title: 'Harbor Lamp at Four', duration: '3:48', note: 'Nylon guitar · brushed snare' },
          { title: 'Cedar Smoke & Vinyl', duration: '4:12', note: 'Wurlitzer · field recording intro' },
          { title: 'Crossing the Salt Bridge', duration: '3:29', note: 'Baritone vocal · cello drone' },
          { title: 'Still Water Lullaby', duration: '5:04', note: 'One-take room mic recording' },
        ],
      },
      {
        name: 'shows',
        label: 'Upcoming Shows',
        type: 'repeatable',
        section: 'tour',
        itemLabel: 'Show',
        itemFields: [
          { name: 'date', label: 'Date', type: 'text', default: 'Mar 14' },
          { name: 'city', label: 'City', type: 'text', default: 'Kolkata' },
          { name: 'venue', label: 'Venue', type: 'text', default: 'The Listening Room' },
          { name: 'ticket_url', label: 'Ticket Link', type: 'url', default: '' },
        ],
        default: [
          { date: 'Mar 14', city: 'Kolkata', venue: 'The Listening Room', ticket_url: '' },
          { date: 'Mar 28', city: 'Bengaluru', venue: 'Indiranagar Vinyl Hall', ticket_url: '' },
          { date: 'Apr 11', city: 'Mumbai', venue: 'Studio Kala Ghoda', ticket_url: '' },
        ],
      },
      { name: 'bio_heading', label: 'Bio Heading', type: 'text', section: 'bio', default: 'Recorded live to quarter-inch tape.' },
      { name: 'bio_body', label: 'Press Biography', type: 'textarea', section: 'bio', default: 'Alder & Pine is an independent acoustic duo focused on intimate rooms, unhurried songwriting, and warm analog arrangements. Their second record, Late Tungsten, was tracked in six nights inside a converted timber loft with zero overdubs.' },
      { name: 'booking_email', label: 'Booking Email', type: 'email', section: 'booking', default: 'booking@alderandpine.example' },
    ],
  },
  assets: [LOCAL_ASSETS.musicStudio],
  renderHtml: (ctx) => {
    const artist = ctx.escapeHtml(str(ctx.data.artist_name, 'Alder & Pine'));
    const album = ctx.escapeHtml(str(ctx.data.album_label));
    const tagline = ctx.escapeHtml(str(ctx.data.tagline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.musicStudio));
    const tracks = list(ctx.data.tracks);
    const shows = list(ctx.data.shows);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'mu-hero')}>
          <nav class="mu-nav">
            <a class="mu-logo" href="#hero">${artist}</a>
            <div class="mu-links">
              <a href="#tracks">Music</a>
              <a href="#tour">Tour</a>
              <a href="#bio">Press Bio</a>
              <a href="#booking">Booking</a>
            </div>
          </nav>
          <div class="mu-grid">
            <div class="mu-copy mu-rev">
              <p class="mu-kicker">${album}</p>
              <h1>${artist}</h1>
              <p class="mu-sub">${tagline}</p>
              <div class="mu-actions">
                <a href="#tracks" class="mu-btn-primary">Explore Tracklist</a>
                <a href="#tour" class="mu-btn-ghost">Live Dates</a>
              </div>
            </div>
            <div class="mu-frame mu-rev wc-three-host" data-wc-three-host style="transition-delay:.12s">
              <img class="wc-three-fallback wc-three-hide-when-ready" src="${heroImg}" alt="${artist} studio session" data-lightbox />
              <div class="wc-three-mount wc-three-interactive" data-wc-three="vinyl-stage" aria-hidden="true"></div>
            </div>
          </div>
        </header>`
      : '';

    const tracksSec = ctx.isSectionEnabled('tracks') && tracks.length
      ? `<section ${secAttr(ctx, 'tracks', 'mu-sec mu-surface')}>
          <div class="mu-wrap">
            <div class="mu-head mu-rev">
              <h2>${album || 'Tracklist'}</h2>
              <span>Select a track to highlight cue notes</span>
            </div>
            <div class="mu-tracks">
              ${tracks.map((t, idx) => `
                <button type="button" class="mu-track mu-rev" data-track-idx="${idx}" style="transition-delay:${idx * 0.06}s">
                  <span class="mu-t-num">0${idx + 1}</span>
                  <span class="mu-t-info">
                    <strong>${ctx.escapeHtml(str(t.title))}</strong>
                    <small>${ctx.escapeHtml(str(t.note))}</small>
                  </span>
                  <span class="mu-eq" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="mu-t-dur">${ctx.escapeHtml(str(t.duration))}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const tourSec = ctx.isSectionEnabled('tour') && shows.length
      ? `<section ${secAttr(ctx, 'tour', 'mu-sec')}>
          <div class="mu-wrap">
            <div class="mu-head mu-rev">
              <h2>Upcoming Shows</h2>
              <span>Intimate acoustic rooms</span>
            </div>
            <div class="mu-shows">
              ${shows.map((s, idx) => {
                const url = ctx.safeUrl(str(s.ticket_url));
                return `<div class="mu-show mu-rev" style="transition-delay:${idx * 0.06}s">
                  <span class="mu-s-date">${ctx.escapeHtml(str(s.date))}</span>
                  <span class="mu-s-city"><strong>${ctx.escapeHtml(str(s.city))}</strong> · ${ctx.escapeHtml(str(s.venue))}</span>
                  ${url ? `<a href="${ctx.escapeAttr(url)}" target="_blank" rel="noopener noreferrer" class="mu-s-btn">Tickets</a>` : `<span class="mu-s-label">On Sale Soon</span>`}
                </div>`;
              }).join('')}
            </div>
          </div>
        </section>`
      : '';

    const bioSec = ctx.isSectionEnabled('bio')
      ? `<section ${secAttr(ctx, 'bio', 'mu-sec mu-surface')}>
          <div class="mu-wrap mu-bio mu-rev">
            <h2>${ctx.escapeHtml(str(ctx.data.bio_heading))}</h2>
            <p>${ctx.escapeHtml(str(ctx.data.bio_body))}</p>
          </div>
        </section>`
      : '';

    const footer = ctx.isSectionEnabled('booking')
      ? `<footer ${secAttr(ctx, 'booking', 'mu-footer')}>
          <div class="mu-wrap mu-foot">
            <div>
              <h3>Press &amp; Booking</h3>
              <p>${ctx.escapeHtml(str(ctx.data.booking_email))}</p>
            </div>
            <span>${artist}</span>
          </div>
        </footer>`
      : '';

    return `${hero}${tracksSec}${tourSec}${bioSec}${footer}`;
  },
  css: `
@keyframes muBar { 0%,100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
.mu-hero { padding: 1.5rem 1.5rem var(--wc-space); }
.mu-nav { max-width: 1140px; margin: 0 auto 3.25rem; display: flex; justify-content: space-between; align-items: center; }
.mu-logo { font-family: var(--wc-font-heading); font-size: 1.3rem; text-decoration: none; color: var(--wc-text); }
.mu-links { display: flex; gap: 1.5rem; font-size: 0.88rem; color: var(--wc-muted); }
.mu-links a { text-decoration: none; transition: color .2s ease; }
.mu-links a:hover { color: var(--wc-primary); }
.mu-grid { max-width: 1140px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.1fr; gap: 3rem; align-items: center; }
.mu-kicker { color: var(--wc-primary); font-size: 0.84rem; font-weight: 600; margin-bottom: 0.85rem; }
.mu-hero h1 { font-size: clamp(2.4rem, 5vw, 4.1rem); font-weight: 400; letter-spacing: -0.02em; }
.mu-sub { margin-top: 1.15rem; font-size: 1.02rem; color: var(--wc-muted); max-width: 48ch; line-height: 1.72; }
.mu-actions { margin-top: 2rem; display: flex; gap: 0.85rem; flex-wrap: wrap; }
.mu-btn-primary { padding: 0.8rem 1.55rem; background: var(--wc-primary); color: var(--wc-btn-text); border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; font-size: 0.9rem; transition: transform .2s ease; }
.mu-btn-primary:hover { transform: translateY(-2px); }
.mu-btn-ghost { padding: 0.8rem 1.55rem; border: 1px solid rgba(242,239,232,0.28); color: var(--wc-text); border-radius: var(--wc-radius); text-decoration: none; font-size: 0.9rem; transition: border-color .2s ease; }
.mu-btn-ghost:hover { border-color: var(--wc-primary); }
.mu-frame { position: relative; overflow: hidden; border-radius: var(--wc-radius); aspect-ratio: 16/10; border: 1px solid rgba(212,154,82,0.28); background: radial-gradient(circle at 50% 45%, #2a241b 0%, #141512 75%); }
.mu-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity .65s ease, transform .9s cubic-bezier(0.16,1,0.3,1); }
.mu-frame:hover img { transform: scale(1.05); }
.mu-sec { padding: var(--wc-space) 1.5rem; }
.mu-surface { background: var(--wc-surface); }
.mu-wrap { max-width: 1040px; margin: 0 auto; }
.mu-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(242,239,232,0.12); }
.mu-head h2 { font-size: clamp(1.65rem, 3vw, 2.3rem); font-weight: 400; }
.mu-head span { font-size: 0.84rem; color: var(--wc-muted); }
.mu-tracks { display: flex; flex-direction: column; }
.mu-track { width: 100%; display: grid; grid-template-columns: 44px 1fr 28px 64px; gap: 1rem; align-items: center; text-align: left; padding: 1.15rem 1rem; background: transparent; border: none; border-bottom: 1px solid rgba(242,239,232,0.1); color: var(--wc-text); cursor: pointer; transition: background-color .2s ease; font-family: inherit; }
.mu-track:hover, .mu-track.is-active { background: rgba(212,154,82,0.09); }
.mu-t-num, .mu-t-dur { font-family: "IBM Plex Mono", monospace; font-size: 0.8rem; color: var(--wc-muted); }
.mu-t-dur { text-align: right; }
.mu-t-info { display: flex; flex-direction: column; gap: 0.2rem; }
.mu-t-info strong { font-size: 1rem; font-weight: 500; }
.mu-t-info small { font-size: 0.82rem; color: var(--wc-muted); }
.mu-eq { display: flex; gap: 2px; height: 14px; align-items: flex-end; opacity: 0; transition: opacity .2s ease; }
.mu-eq i { width: 3px; height: 100%; background: var(--wc-primary); display: block; transform-origin: bottom; }
.mu-track.is-active .mu-eq { opacity: 1; }
.mu-track.is-active .mu-eq i:nth-child(1) { animation: muBar .75s ease-in-out infinite; }
.mu-track.is-active .mu-eq i:nth-child(2) { animation: muBar .55s ease-in-out .15s infinite; }
.mu-track.is-active .mu-eq i:nth-child(3) { animation: muBar .9s ease-in-out .3s infinite; }
.mu-shows { display: flex; flex-direction: column; }
.mu-show { display: grid; grid-template-columns: 110px 1fr auto; gap: 1rem; align-items: center; padding: 1.25rem 0; border-bottom: 1px solid rgba(242,239,232,0.12); }
.mu-s-date { font-family: "IBM Plex Mono", monospace; font-size: 0.84rem; color: var(--wc-primary); }
.mu-s-city { font-size: 0.96rem; color: var(--wc-muted); }
.mu-s-city strong { color: var(--wc-text); font-weight: 500; }
.mu-s-btn { padding: 0.45rem 1rem; border: 1px solid var(--wc-primary); color: var(--wc-primary); text-decoration: none; font-size: 0.82rem; border-radius: var(--wc-radius); }
.mu-s-label { font-size: 0.8rem; color: var(--wc-muted); }
.mu-bio { display: grid; grid-template-columns: 1fr 1.25fr; gap: 2.5rem; align-items: start; }
.mu-bio h2 { font-size: clamp(1.6rem, 2.8vw, 2.25rem); font-weight: 400; }
.mu-bio p { font-size: 1rem; color: var(--wc-muted); line-height: 1.78; }
.mu-footer { border-top: 1px solid rgba(242,239,232,0.12); padding: 2.5rem 1.5rem; }
.mu-foot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
.mu-foot h3 { font-size: 1.2rem; font-weight: 400; }
.mu-foot p { color: var(--wc-primary); font-size: 0.92rem; margin-top: 0.25rem; }
.mu-foot > span { font-size: 0.86rem; color: var(--wc-muted); }
.mu-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.mu-rev.vis, .mu-rev.is-visible, .mu-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 820px) {
  .mu-grid, .mu-bio { grid-template-columns: 1fr; gap: 2rem; }
  .mu-links { display: none; }
  .mu-show { grid-template-columns: 1fr; gap: 0.35rem; }
}
`,
  js: `
(function () {
  var tracks = document.querySelectorAll('.mu-track');
  tracks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wasActive = btn.classList.contains('is-active');
      tracks.forEach(function (b) { b.classList.remove('is-active'); });
      if (!wasActive) btn.classList.add('is-active');
    });
  });
})();
`,
};
