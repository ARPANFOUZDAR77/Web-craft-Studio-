import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const onlineCourseTemplate: WebsiteTemplate = {
  manifest: {
    id: 'online-course-001',
    name: 'Online Course & Bootcamp',
    category: 'education',
    description: 'Modern typography-led cohort course page with interactive syllabus accordion, cohort dates, instructor bio, and enrollment form.',
    style: 'bold',
    layout: 'single-page',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'faq', 'contact-form', '3d-webgl'],
    threejs: true,
    thumbnailPalette: {
      bg: '#0F172A',
      surface: '#1E293B',
      primary: '#F8FAFC',
      accent: '#38BDF8',
      text: '#F8FAFC',
    },
    defaultTheme: {
      primaryColor: '#38BDF8',
      secondaryColor: '#0EA5E9',
      backgroundColor: '#0F172A',
      surfaceColor: '#1E293B',
      textColor: '#F8FAFC',
      mutedTextColor: '#94A3B8',
      buttonTextColor: '#0F172A',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
    sections: [
      { id: 'hero', label: 'Course Hero', defaultEnabled: true },
      { id: 'modules', label: 'Syllabus Modules', defaultEnabled: true },
      { id: 'instructor', label: 'Instructor', optional: true, defaultEnabled: true },
      { id: 'enroll', label: 'Enrollment & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'course_name', label: 'Course Title', type: 'text', required: true, section: 'hero', default: 'Modern Frontend Craft' },
      { name: 'cohort', label: 'Cohort Info', type: 'text', section: 'hero', default: '6-Week Live Cohort · Starts March 2027' },
      { name: 'summary', label: 'Course Summary', type: 'textarea', section: 'hero', default: 'Learn responsive layout math, accessible design systems, smooth web motion, and production deployment through six real-world studio builds.' },
      { name: 'tuition', label: 'Tuition Fee', type: 'text', section: 'hero', default: '$290 · Early Bird' },
      {
        name: 'modules',
        label: 'Weekly Syllabus',
        type: 'repeatable',
        section: 'modules',
        itemLabel: 'Module',
        itemFields: [
          { name: 'week', label: 'Week', type: 'text', default: 'Week 1' },
          { name: 'title', label: 'Module Title', type: 'text', default: 'Foundations' },
          { name: 'detail', label: 'Topics Covered', type: 'textarea', default: 'Semantic HTML, layout grids, and typography hierarchy.' },
        ],
        default: [
          { week: 'Week 1', title: 'Layout & Visual Hierarchy', detail: 'CSS Grid, Flexbox, fluid spacing scales, and building crisp desktop-to-mobile foundations.' },
          { week: 'Week 2', title: 'Typography & Color Systems', detail: 'Accessible contrast ratios, dual-theme tokens, and editorial font pairings.' },
          { week: 'Week 3', title: 'Interactive UI & State', detail: 'Forms, accordions, live filtering, keyboard navigation, and client-side persistence.' },
          { week: 'Week 4', title: 'Web Motion & Polish', detail: 'Compositor-only transitions, scroll reveals, reduced-motion respect, and tactile micro-interactions.' },
        ],
      },
      { name: 'instructor_name', label: 'Instructor Name', type: 'text', section: 'instructor', default: 'Arjun Deshmukh' },
      { name: 'instructor_bio', label: 'Instructor Bio', type: 'textarea', section: 'instructor', default: 'Principal UI engineer with nine years building fast web applications and mentoring over 600 designers and developers.' },
      { name: 'email', label: 'Admissions Email', type: 'email', section: 'enroll', default: 'cohort@frontendcraft.example' },
    ],
  },
  assets: [],
  renderHtml: (ctx) => {
    const title = ctx.escapeHtml(str(ctx.data.course_name, 'Modern Frontend Craft'));
    const cohort = ctx.escapeHtml(str(ctx.data.cohort));
    const summary = ctx.escapeHtml(str(ctx.data.summary));
    const tuition = ctx.escapeHtml(str(ctx.data.tuition));
    const modules = list(ctx.data.modules);

    const hero = ctx.isSectionEnabled('hero')
      ? `<header ${secAttr(ctx, 'hero', 'oc-hero wc-three-host')} data-wc-three-host>
          <div class="wc-three-mount" data-wc-three="grid-matrix" aria-hidden="true"></div>
          <div class="oc-scrim" aria-hidden="true"></div>
          <nav class="oc-nav">
            <a class="oc-brand" href="#hero">${title}</a>
            <div class="oc-links">
              <a href="#modules">Syllabus</a>
              <a href="#instructor">Instructor</a>
              <a href="#enroll">Enroll</a>
            </div>
          </nav>
          <div class="oc-hero-inner oc-rev">
            <p class="oc-kicker">${cohort}</p>
            <h1>${title}</h1>
            <p class="oc-sub">${summary}</p>
            <div class="oc-actions">
              <a href="#enroll" class="oc-btn-p">Reserve Seat · ${tuition}</a>
              <a href="#modules" class="oc-btn-s">Browse Syllabus</a>
            </div>
            <div class="oc-metrics">
              <div><strong data-count-to="6">6</strong><span>Live weeks</span></div>
              <div><strong data-count-to="12">12</strong><span>Studio critiques</span></div>
              <div><strong data-count-to="600" data-count-suffix="+">600+</strong><span>Alumni shipped</span></div>
            </div>
          </div>
        </header>`
      : '';

    const mods = ctx.isSectionEnabled('modules') && modules.length
      ? `<section ${secAttr(ctx, 'modules', 'oc-sec oc-surface')}>
          <div class="oc-wrap">
            <h2 class="oc-h2 oc-rev">Curriculum &amp; Weekly Builds</h2>
            <div class="oc-list">
              ${modules.map((m, idx) => `
                <details class="oc-mod oc-rev" ${idx === 0 ? 'open' : ''}>
                  <summary>
                    <span class="oc-wk">${ctx.escapeHtml(str(m.week))}</span>
                    <strong>${ctx.escapeHtml(str(m.title))}</strong>
                    <span class="oc-plus">+</span>
                  </summary>
                  <div class="wc-faq-body oc-mod-body">${ctx.escapeHtml(str(m.detail))}</div>
                </details>
              `).join('')}
            </div>
          </div>
        </section>`
      : '';

    const inst = ctx.isSectionEnabled('instructor')
      ? `<section ${secAttr(ctx, 'instructor', 'oc-sec')}>
          <div class="oc-wrap oc-inst oc-rev">
            <div class="oc-inst-kicker">Your Instructor</div>
            <h2>${ctx.escapeHtml(str(ctx.data.instructor_name))}</h2>
            <p>${ctx.escapeHtml(str(ctx.data.instructor_bio))}</p>
          </div>
        </section>`
      : '';

    const enroll = ctx.isSectionEnabled('enroll')
      ? `<footer ${secAttr(ctx, 'enroll', 'oc-footer')}>
          <div class="oc-wrap oc-enroll oc-rev">
            <h2>Apply for the upcoming cohort</h2>
            <p>${cohort} · ${tuition}</p>
            <form id="oc-form" class="oc-form">
              <input type="email" required placeholder="Your email address" aria-label="Your email address" />
              <button type="submit">Request Syllabus &amp; Seat</button>
            </form>
            <p id="oc-msg" class="oc-msg" role="status"></p>
            <div class="oc-foot-meta">${ctx.escapeHtml(str(ctx.data.email))}</div>
          </div>
        </footer>`
      : '';

    return `${hero}${mods}${inst}${enroll}`;
  },
  css: `
.oc-hero { position: relative; padding: 1.5rem 1.5rem var(--wc-space); background: radial-gradient(circle at 80% 15%, rgba(56,189,248,0.16), transparent 45%), var(--wc-bg); overflow: hidden; }
.oc-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.72) 55%, rgba(15,23,42,0.9) 100%); pointer-events: none; z-index: 1; }
.oc-nav { position: relative; z-index: 2; max-width: 1080px; margin: 0 auto 4rem; display: flex; justify-content: space-between; align-items: center; }
.oc-brand { font-weight: 700; font-size: 1rem; text-decoration: none; color: var(--wc-text); }
.oc-links { display: flex; gap: 1.75rem; font-size: 0.9rem; color: var(--wc-muted); }
.oc-links a { text-decoration: none; }
.oc-hero-inner { position: relative; z-index: 2; max-width: 780px; margin: 0 auto; text-align: center; }
.oc-kicker { color: var(--wc-primary); font-family: "IBM Plex Mono", monospace; font-size: 0.82rem; margin-bottom: 1rem; }
.oc-hero h1 { font-size: clamp(2.4rem, 5.4vw, 4.2rem); font-weight: 700; letter-spacing: -0.03em; }
.oc-sub { margin: 1.25rem auto 0; max-width: 56ch; font-size: 1.06rem; color: var(--wc-muted); line-height: 1.72; }
.oc-actions { margin-top: 2rem; display: flex; gap: 0.85rem; justify-content: center; flex-wrap: wrap; }
.oc-btn-p { padding: 0.85rem 1.65rem; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); font-weight: 700; text-decoration: none; transition: transform .2s ease; }
.oc-btn-p:hover { transform: translateY(-2px); }
.oc-btn-s { padding: 0.85rem 1.65rem; border-radius: var(--wc-radius); border: 1px solid rgba(248,250,252,0.22); color: var(--wc-text); text-decoration: none; font-weight: 500; }
.oc-metrics { margin-top: 3.5rem; display: inline-flex; gap: 2.75rem; flex-wrap: wrap; justify-content: center; padding-top: 2rem; border-top: 1px solid rgba(248,250,252,0.12); }
.oc-metrics strong { display: block; font-size: 2rem; color: var(--wc-primary); font-variant-numeric: tabular-nums; }
.oc-metrics span { font-size: 0.8rem; color: var(--wc-muted); }
.oc-sec { padding: var(--wc-space) 1.5rem; }
.oc-surface { background: var(--wc-surface); }
.oc-wrap { max-width: 820px; margin: 0 auto; }
.oc-h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 700; margin-bottom: 2rem; }
.oc-mod { border-bottom: 1px solid rgba(248,250,252,0.12); padding: 1.25rem 0; }
.oc-mod summary { display: grid; grid-template-columns: 90px 1fr 24px; gap: 1rem; align-items: center; }
.oc-wk { font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--wc-primary); }
.oc-mod strong { font-size: 1.12rem; }
.oc-plus { font-size: 1.35rem; color: var(--wc-primary); transition: transform .25s ease; text-align: right; }
.oc-mod[open] .oc-plus { transform: rotate(45deg); }
.oc-mod-body { padding: 0.85rem 0 0.25rem 106px; color: var(--wc-muted); font-size: 0.94rem; line-height: 1.68; }
.oc-inst { text-align: center; }
.oc-inst-kicker { color: var(--wc-primary); font-size: 0.82rem; font-weight: 600; margin-bottom: 0.5rem; }
.oc-inst h2 { font-size: clamp(1.7rem, 3vw, 2.2rem); }
.oc-inst p { margin: 0.9rem auto 0; max-width: 58ch; color: var(--wc-muted); line-height: 1.75; }
.oc-footer { background: #090E1A; padding: var(--wc-space) 1.5rem 2.75rem; text-align: center; }
.oc-enroll h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); }
.oc-enroll > p { margin-top: 0.5rem; color: var(--wc-muted); }
.oc-form { margin-top: 1.5rem; display: flex; gap: 0.65rem; justify-content: center; flex-wrap: wrap; max-width: 520px; margin-left: auto; margin-right: auto; }
.oc-form input { flex: 1; min-width: 220px; padding: 0.82rem 1rem; border-radius: var(--wc-radius); border: 1px solid rgba(248,250,252,0.18); background: rgba(255,255,255,0.06); color: #fff; font-size: 0.92rem; }
.oc-form button { padding: 0.82rem 1.45rem; border: none; border-radius: var(--wc-radius); background: var(--wc-primary); color: var(--wc-btn-text); font-weight: 700; cursor: pointer; }
.oc-msg { margin-top: 0.85rem; color: var(--wc-primary); font-size: 0.88rem; min-height: 1.2em; }
.oc-foot-meta { margin-top: 2.25rem; font-family: "IBM Plex Mono", monospace; font-size: 0.8rem; color: var(--wc-muted); }
.oc-rev { opacity: 0; transform: translate3d(0, 20px, 0); transition: opacity .68s cubic-bezier(0.16,1,0.3,1), transform .68s cubic-bezier(0.16,1,0.3,1); }
.oc-rev.vis, .oc-rev.is-visible, .oc-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 680px) {
  .oc-links { display: none; }
  .oc-mod-body { padding-left: 0; }
}
`,
  js: `/* Form submission handled by global WebCraft form runtime (Forms & Bookings settings) */`,
};
