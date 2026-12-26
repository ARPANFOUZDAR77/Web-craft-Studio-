import { WebsiteTemplate } from '../../types';
import { LOCAL_ASSETS, list, secAttr, str } from '../helpers';

export const wellnessStudioTemplate: WebsiteTemplate = {
  manifest: {
    id: 'wellness-studio-001',
    name: 'Yoga & Wellness Studio',
    category: 'business',
    description: 'Calm sunlit studio website for yoga, pilates, and breathwork practices with class timetable, membership plans, instructors, and trial booking.',
    style: 'warm',
    layout: 'split-hero',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'schedule', 'contact-form', '3d-webgl'],
    threejs: true,
    thumbnailImage: LOCAL_ASSETS.yogaStudio,
    thumbnailPalette: {
      bg: '#F8F6F1',
      surface: '#EFEBE1',
      primary: '#2F4036',
      accent: '#A97851',
      text: '#222A25',
    },
    defaultTheme: {
      primaryColor: '#2F4036',
      secondaryColor: '#A97851',
      backgroundColor: '#F8F6F1',
      surfaceColor: '#EFEBE1',
      textColor: '#222A25',
      mutedTextColor: '#61665F',
      buttonTextColor: '#F8F6F1',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'relaxed',
    },
    sections: [
      { id: 'hero', label: 'Studio Hero', defaultEnabled: true },
      { id: 'stats', label: 'Studio Highlights', optional: true, defaultEnabled: true },
      { id: 'classes', label: 'Weekly Timetable', defaultEnabled: true },
      { id: 'memberships', label: 'Memberships', optional: true, defaultEnabled: true },
      { id: 'trial', label: 'Book a Trial & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'studio_name', label: 'Studio Name', type: 'text', required: true, section: 'hero', default: 'Sora Movement House' },
      { name: 'headline', label: 'Hero Headline', type: 'text', required: true, section: 'hero', default: 'Breathe slower. Move with quiet strength.' },
      { name: 'subheadline', label: 'Hero Description', type: 'textarea', section: 'hero', default: 'Small-group yoga, reformer pilates, and evening breathwork sessions held inside a sunlit oak and limestone sanctuary.' },
      { name: 'hero_image', label: 'Studio Photo', type: 'image', section: 'hero', default: LOCAL_ASSETS.yogaStudio },
      {
        name: 'classes',
        label: 'Class Timetable',
        type: 'repeatable',
        section: 'classes',
        itemLabel: 'Class',
        itemFields: [
          { name: 'time', label: 'Time & Days', type: 'text', default: 'Mon / Wed · 7:00 AM' },
          { name: 'title', label: 'Class Name', type: 'text', default: 'Morning Vinyasa' },
          { name: 'teacher', label: 'Instructor & Level', type: 'text', default: 'Anika Bose · All Levels' },
        ],
        default: [
          { time: 'Mon / Wed · 7:00 AM', title: 'Morning Vinyasa Flow', teacher: 'Anika Bose · All Levels' },
          { time: 'Tue / Thu · 8:30 AM', title: 'Alignment & Core Pilates', teacher: 'Neha Kulkarni · Beginner Friendly' },
          { time: 'Fri · 6:00 PM', title: 'Slow Yin & Sound Rest', teacher: 'Raghav Menon · Restorative' },
          { time: 'Sat · 9:30 AM', title: 'Pranayama & Sunlight Flow', teacher: 'Anika Bose · Open Level' },
        ],
      },
      {
        name: 'plans',
        label: 'Membership Plans',
        type: 'repeatable',
        section: 'memberships',
        itemLabel: 'Plan',
        itemFields: [
          { name: 'name', label: 'Plan Name', type: 'text', default: 'Drop-In Pass' },
          { name: 'price', label: 'Price', type: 'text', default: '₹650' },
          { name: 'detail', label: 'Includes', type: 'textarea', default: 'Single guided session with mat and herbal tea.' },
        ],
        default: [
          { name: 'Single Class Pass', price: '₹650', detail: 'One 60-minute class, cork mat rental, and post-practice ginger tea.' },
          { name: 'Eight-Class Monthly', price: '₹3,900', detail: 'Flexible morning or evening bookings valid for 45 days.' },
          { name: 'Unlimited Sanctuary', price: '₹5,800', detail: 'Daily practice, weekend workshops, and complimentary guest pass.' },
        ],
      },
      { name: 'address', label: 'Studio Address', type: 'text', section: 'trial', default: '42 Garden Lane, Indiranagar · Open Daily 6:30 AM – 8:30 PM' },
      { name: 'email', label: 'Contact Email', type: 'email', section: 'trial', default: 'hello@soramovement.example' },
    ],
  },
  assets: [LOCAL_ASSETS.yogaStudio],
  renderHtml: (ctx) => {
    const studio = ctx.escapeHtml(str(ctx.data.studio_name, 'Sora Movement House'));
    const headline = ctx.escapeHtml(str(ctx.data.headline));
    const sub = ctx.escapeHtml(str(ctx.data.subheadline));
    const heroImg = ctx.escapeAttr(ctx.resolveImage(ctx.data.hero_image, LOCAL_ASSETS.yogaStudio));
    const classes = list(ctx.data.classes);
    const plans = list(ctx.data.plans);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'ws-hero')}>
          <nav class="ws-nav">
            <a class="ws-brand" href="#hero">${studio}</a>
            <div class="ws-links">
              <a href="#classes">Schedule</a>
              <a href="#memberships">Pricing</a>
              <a href="#trial">Visit</a>
            </div>
            <a href="#trial" class="ws-nav-btn">First Class</a>
          </nav>
          <div class="ws-split">
            <div class="ws-copy ws-rev">
              <h1>${headline}</h1>
              <p>${sub}</p>
              <div class="ws-actions">
                <a href="#trial" class="ws-btn-p">Book Intro Class</a>
                <a href="#classes" class="ws-btn-s">View Schedule</a>
              </div>
            </div>
            <div class="ws-media ws-rev" style="transition-delay:.12s">
              <img src="${heroImg}" alt="${studio} interior" data-lightbox />
            </div>
          </div>
        </header>`
      : '';

    const stats = ctx.isSectionEnabled('stats')
      ? `<section ${secAttr(ctx, 'stats', 'ws-stats')}>
          <div class="ws-wrap ws-stat-grid">
            <div class="ws-rev"><strong data-count-to="12">12</strong><span>Max mats per class</span></div>
            <div class="ws-rev" style="transition-delay:.08s"><strong data-count-to="28" data-count-suffix="+">28+</strong><span>Weekly guided sessions</span></div>
            <div class="ws-rev" style="transition-delay:.16s"><strong data-count-to="6">6</strong><span>Senior instructors</span></div>
            <div class="ws-rev" style="transition-delay:.24s"><strong data-count-to="98" data-count-suffix="%">98%</strong><span>Returning members</span></div>
          </div>
        </section>`
      : '';

    const classesSec = ctx.isSectionEnabled('classes') && classes.length
      ? `<section ${secAttr(ctx, 'classes', 'ws-sec')}>
          <div class="ws-wrap">
            <div class="ws-head ws-rev">
              <h2>Weekly Timetable</h2>
              <span>Mats, bolsters, and herbal infusions included</span>
            </div>
            <div class="ws-list">
              ${classes.map((c, idx) => `
                <div class="ws-row ws-rev" style="transition-delay:${idx * 0.07}s">
                  <span class="ws-time">${ctx.escapeHtml(str(c.time))}</span>
                  <h3>${ctx.escapeHtml(str(c.title))}</h3>
                  <span class="ws-teacher">${ctx.escapeHtml(str(c.teacher))}</span>
                </div>
              `).join('')}
            </div>
            <div class="ws-zen-panel ws-rev" style="transition-delay:.14s">
              <div class="ws-zen-copy">
                <span class="ws-zen-eyebrow">Breathwork &amp; Balance</span>
                <h3>Pause for one slow exhale.</h3>
                <p>Move gently across the water ripple study below while your studio schedule settles into view.</p>
              </div>
              <div class="ws-zen-stage wc-three-host" data-wc-three-host>
                <div class="wc-three-mount wc-three-interactive" data-wc-three="zen-ripples" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </section>`
      : '';

    const memSec = ctx.isSectionEnabled('memberships') && plans.length
      ? `<section ${secAttr(ctx, 'memberships', 'ws-sec ws-surface')}>
          <div class="ws-wrap">
            <div class="ws-head ws-rev">
              <h2>Memberships &amp; Passes</h2>
              <span>Pause anytime with zero cancellation fees</span>
            </div>
            <div class="ws-cards">
              ${plans.map((p, idx) => `
                <article class="ws-card ws-rev" style="transition-delay:${idx * 0.08}s">
                  <div class="ws-plan">${ctx.escapeHtml(str(p.name))}</div>
                  <div class="ws-price">${ctx.escapeHtml(str(p.price))}</div>
                  <p>${ctx.escapeHtml(str(p.detail))}</p>
                  <a href="#trial">Reserve Spot</a>
                </article>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const trial = ctx.isSectionEnabled('trial')
      ? `<footer ${secAttr(ctx, 'trial', 'ws-footer')}>
          <div class="ws-wrap ws-trial-grid">
            <div class="ws-rev">
              <h2>Begin with a calm trial morning</h2>
              <p>Leave your details and our studio host will confirm your preferred session time.</p>
              <p class="ws-addr">${ctx.escapeHtml(str(ctx.data.address))}<br/>${ctx.escapeHtml(str(ctx.data.email))}</p>
            </div>
            <form id="ws-form" class="ws-form ws-rev">
              <input type="text" required placeholder="Your name" aria-label="Your name" />
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <select aria-label="Preferred practice">
                <option>Morning Vinyasa Flow</option>
                <option>Alignment &amp; Core Pilates</option>
                <option>Slow Yin &amp; Sound Rest</option>
              </select>
              <button type="submit">Request Trial Pass</button>
              <p id="ws-msg" class="ws-msg" role="status"></p>
            </form>
          </div>
        </footer>`
      : '';

    return `${hero}${stats}${classesSec}${memSec}${trial}`;
  },
  css: `
.ws-hero { padding: 1.5rem 1.5rem var(--wc-space); }
.ws-nav { max-width: 1180px; margin: 0 auto 3.25rem; display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; }
.ws-brand { font-family: var(--wc-font-heading); font-size: 1.25rem; text-decoration: none; color: var(--wc-primary); }
.ws-links { display: flex; gap: 1.75rem; font-size: 0.9rem; color: var(--wc-muted); }
.ws-links a { text-decoration: none; transition: color .2s; }
.ws-nav-btn { padding: 0.55rem 1.15rem; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); font-size: 0.84rem; text-decoration: none; font-weight: 500; }
.ws-split { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center; }
.ws-copy h1 { font-size: clamp(2.2rem, 4.5vw, 3.7rem); font-weight: 400; color: var(--wc-primary); }
.ws-copy p { margin-top: 1.15rem; font-size: 1.04rem; color: var(--wc-muted); line-height: 1.75; max-width: 48ch; }
.ws-actions { margin-top: 2rem; display: flex; gap: 0.85rem; flex-wrap: wrap; }
.ws-btn-p { padding: 0.82rem 1.6rem; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); text-decoration: none; font-weight: 500; transition: transform .2s ease; }
.ws-btn-p:hover { transform: translateY(-2px); }
.ws-btn-s { padding: 0.82rem 1.6rem; border-radius: var(--wc-radius); border: 1px solid rgba(47,64,54,0.28); color: var(--wc-primary); text-decoration: none; font-weight: 500; }
.ws-media { overflow: hidden; border-radius: 18px 18px var(--wc-radius) var(--wc-radius); aspect-ratio: 16/10; border: 1px solid rgba(169,120,81,0.25); }
.ws-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .9s ease; }
.ws-media:hover img { transform: scale(1.04); }
.ws-stats { background: var(--wc-surface); border-top: 1px solid rgba(47,64,54,0.08); border-bottom: 1px solid rgba(47,64,54,0.08); padding: 2.75rem 1.5rem; }
.ws-wrap { max-width: 1180px; margin: 0 auto; }
.ws-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; text-align: center; }
.ws-stat-grid strong { display: block; font-family: var(--wc-font-heading); font-size: 2.2rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.ws-stat-grid span { font-size: 0.82rem; color: var(--wc-muted); }
.ws-sec { padding: var(--wc-space) 1.5rem; }
.ws-surface { background: var(--wc-surface); }
.ws-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2.25rem; padding-bottom: 0.9rem; border-bottom: 1px solid rgba(47,64,54,0.16); }
.ws-head h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; color: var(--wc-primary); }
.ws-head span { font-size: 0.85rem; color: var(--wc-muted); }
.ws-list { display: flex; flex-direction: column; }
.ws-row { display: grid; grid-template-columns: 220px 1fr 220px; gap: 1rem; align-items: center; padding: 1.35rem 0; border-bottom: 1px solid rgba(47,64,54,0.1); transition: transform .25s ease; }
.ws-row:hover { transform: translateX(6px); }
.ws-time { font-family: "IBM Plex Mono", monospace; font-size: 0.8rem; color: var(--wc-secondary); font-weight: 600; }
.ws-row h3 { font-size: 1.25rem; font-weight: 400; color: var(--wc-primary); }
.ws-teacher { font-size: 0.88rem; color: var(--wc-muted); text-align: right; }
.ws-zen-panel { margin-top: 3rem; display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 2rem; align-items: center; padding: 1.5rem 2rem; background: var(--wc-surface); border-radius: 16px; border: 1px solid rgba(169,120,81,0.22); }
.ws-zen-eyebrow { font-family: "IBM Plex Mono", monospace; font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--wc-secondary); }
.ws-zen-copy h3 { margin-top: 0.55rem; font-size: 1.55rem; font-weight: 400; color: var(--wc-primary); }
.ws-zen-copy p { margin-top: 0.5rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; }
.ws-zen-stage { position: relative; height: 240px; width: 100%; border-radius: 12px; background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.55) 0%, rgba(239,235,225,0.6) 80%); overflow: hidden; }
.ws-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.ws-card { background: var(--wc-bg); padding: 2rem; border-radius: var(--wc-radius); border: 1px solid rgba(47,64,54,0.12); display: flex; flex-direction: column; transition: transform .25s ease, border-color .25s ease; }
.ws-card:hover { transform: translateY(-4px); border-color: var(--wc-secondary); }
.ws-plan { font-size: 0.86rem; font-weight: 600; color: var(--wc-secondary); }
.ws-price { margin-top: 0.5rem; font-family: var(--wc-font-heading); font-size: 2rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.ws-card p { margin-top: 0.85rem; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.65; flex: 1; }
.ws-card a { margin-top: 1.5rem; padding: 0.7rem; text-align: center; background: var(--wc-primary); color: var(--wc-btn-text); border-radius: var(--wc-radius); text-decoration: none; font-size: 0.88rem; font-weight: 500; }
.ws-footer { background: var(--wc-primary); color: var(--wc-btn-text); padding: var(--wc-space) 1.5rem; }
.ws-trial-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.ws-footer h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 400; }
.ws-footer p { margin-top: 0.7rem; opacity: 0.82; line-height: 1.7; }
.ws-addr { font-size: 0.86rem; opacity: 0.74; }
.ws-form { display: flex; flex-direction: column; gap: 0.85rem; }
.ws-form input, .ws-form select { padding: 0.8rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.08); color: #fff; font-size: 0.92rem; }
.ws-form input::placeholder { color: rgba(255,255,255,0.65); }
.ws-form select option { color: #111; }
.ws-form button { padding: 0.85rem; border: none; border-radius: var(--wc-radius); background: var(--wc-secondary); color: #fff; font-weight: 600; cursor: pointer; }
.ws-msg { font-size: 0.86rem; color: #F5DEC7; min-height: 1.2em; }
.ws-rev { opacity: 0; transform: translate3d(0, 22px, 0); transition: opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1); }
.ws-rev.vis, .ws-rev.is-visible, .ws-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 860px) {
  .ws-split, .ws-cards, .ws-trial-grid, .ws-zen-panel { grid-template-columns: 1fr; }
  .ws-zen-panel { padding: 1.25rem; }
  .ws-stat-grid { grid-template-columns: repeat(2, 1fr); }
  .ws-row { grid-template-columns: 1fr; gap: 0.25rem; }
  .ws-teacher { text-align: left; }
  .ws-links { display: none; }
}
`,
  js: `/* Form submission handled by global WebCraft form runtime (Forms & Bookings settings) */`,
};
