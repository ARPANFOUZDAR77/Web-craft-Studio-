import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const resumeCvTemplate: WebsiteTemplate = {
  manifest: {
    id: 'resume-cv-001',
    name: 'Resume & Editorial CV',
    category: 'portfolio',
    description: 'Clean printable online resume and CV featuring structured experience timeline, core skills, education, and one-click Print / Save PDF.',
    style: 'classic',
    layout: 'single-page',
    version: '1.0.0',
    addedAt: '2026-12-26',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'social-links'],
    thumbnailPalette: {
      bg: '#FFFFFF',
      surface: '#F4F5F7',
      primary: '#111827',
      accent: '#2563EB',
      text: '#111827',
    },
    defaultTheme: {
      primaryColor: '#111827',
      secondaryColor: '#2563EB',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F4F5F7',
      textColor: '#111827',
      mutedTextColor: '#4B5563',
      buttonTextColor: '#FFFFFF',
      headingFont: 'Editorial Serif',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'compact',
    },
    sections: [
      { id: 'header', label: 'Profile Header', defaultEnabled: true },
      { id: 'experience', label: 'Experience', defaultEnabled: true },
      { id: 'skills', label: 'Skills & Education', defaultEnabled: true },
      { id: 'footer', label: 'Contact Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'full_name', label: 'Full Name', type: 'text', required: true, section: 'header', default: 'Riya Mukherjee' },
      { name: 'role', label: 'Headline / Role', type: 'text', section: 'header', default: 'Senior Product Designer' },
      { name: 'summary', label: 'Executive Summary', type: 'textarea', section: 'header', default: 'Product designer specializing in accessible design systems, local-first web applications, and clear data workflows across fintech and creative tools.' },
      { name: 'location', label: 'Location', type: 'text', section: 'header', default: 'Kolkata, India' },
      { name: 'email', label: 'Email', type: 'email', section: 'header', default: 'riya.mukherjee@example.com' },
      {
        name: 'experience',
        label: 'Work Experience',
        type: 'repeatable',
        section: 'experience',
        itemLabel: 'Role',
        itemFields: [
          { name: 'period', label: 'Dates', type: 'text', default: '2023 – Present' },
          { name: 'title', label: 'Role & Company', type: 'text', default: 'Lead Designer · Northstar' },
          { name: 'notes', label: 'Impact Summary', type: 'textarea', default: 'Designed shared component library adopted across four web products.' },
        ],
        default: [
          { period: '2023 – Present', title: 'Senior Product Designer · Harbor Labs', notes: 'Led redesign of the core analytics studio, reducing onboarding time by 38% across 18,000 monthly teams.' },
          { period: '2020 – 2023', title: 'Product Designer · Clearpath Software', notes: 'Built and maintained an accessible dual-theme design system serving web and mobile engineering squads.' },
          { period: '2018 – 2020', title: 'Visual Designer · Studio Verve', notes: 'Delivered responsive editorial websites and identity systems for cultural institutions and startups.' },
        ],
      },
      { name: 'skills', label: 'Core Skills (comma-separated)', type: 'textarea', section: 'skills', default: 'Design Systems, Prototyping, Figma, Responsive CSS, TypeScript, Accessibility (WCAG AA), User Research' },
      { name: 'education', label: 'Education', type: 'text', section: 'skills', default: 'B.Des in Interaction Design · Jadavpur University · 2018' },
    ],
  },
  assets: [],
  renderHtml: (ctx) => {
    const name = ctx.escapeHtml(str(ctx.data.full_name, 'Your Name'));
    const role = ctx.escapeHtml(str(ctx.data.role));
    const summary = ctx.escapeHtml(str(ctx.data.summary));
    const loc = ctx.escapeHtml(str(ctx.data.location));
    const email = str(ctx.data.email);
    const exp = list(ctx.data.experience);
    const skills = str(ctx.data.skills)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const header = ctx.isSectionEnabled('header')
      ? `<header ${secAttr(ctx, 'header', 'cv-head cv-rev')}>
          <div class="cv-top">
            <div>
              <h1>${name}</h1>
              <p class="cv-role">${role}</p>
            </div>
            <button type="button" class="cv-print" id="cv-print-btn">Print / Save PDF</button>
          </div>
          <p class="cv-meta">${loc}${email ? ` · <a href="mailto:${ctx.escapeAttr(email)}">${ctx.escapeHtml(email)}</a>` : ''}</p>
          <p class="cv-summary">${summary}</p>
        </header>`
      : '';

    const experience = ctx.isSectionEnabled('experience') && exp.length
      ? `<section ${secAttr(ctx, 'experience', 'cv-sec')}>
          <h2 class="cv-rev">Experience</h2>
          <div class="cv-list">
            ${exp.map((item, idx) => `
              <article class="cv-row cv-rev" style="transition-delay:${idx * 0.07}s">
                <div class="cv-period">${ctx.escapeHtml(str(item.period))}</div>
                <div>
                  <h3>${ctx.escapeHtml(str(item.title))}</h3>
                  <p>${ctx.escapeHtml(str(item.notes))}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>`
      : '';

    const skillSec = ctx.isSectionEnabled('skills')
      ? `<section ${secAttr(ctx, 'skills', 'cv-sec cv-two')}>
          <div class="cv-rev">
            <h2>Core Capabilities</h2>
            <p class="cv-skills">${skills.map((s) => ctx.escapeHtml(s)).join(' · ')}</p>
          </div>
          <div class="cv-rev" style="transition-delay:.08s">
            <h2>Education</h2>
            <p class="cv-edu">${ctx.escapeHtml(str(ctx.data.education))}</p>
          </div>
        </section>`
      : '';

    const footer = ctx.isSectionEnabled('footer')
      ? `<footer ${secAttr(ctx, 'footer', 'cv-footer')}>
          <span>${name} · Curriculum Vitae</span>
          <span>${ctx.escapeHtml(email)}</span>
        </footer>`
      : '';

    return `<div class="cv-sheet">${header}${experience}${skillSec}${footer}</div>`;
  },
  css: `
.cv-sheet { max-width: 840px; margin: 0 auto; padding: 3.5rem 1.75rem 3rem; display: flex; flex-direction: column; gap: 2.75rem; min-height: 100vh; }
.cv-head { border-bottom: 1.5px solid var(--wc-primary); padding-bottom: 2rem; }
.cv-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 1.5rem; flex-wrap: wrap; }
.cv-head h1 { font-size: clamp(2.1rem, 4.4vw, 3.2rem); font-weight: 400; color: var(--wc-primary); }
.cv-role { margin-top: 0.35rem; font-size: 1.05rem; color: var(--wc-secondary); font-weight: 600; }
.cv-print { padding: 0.6rem 1.15rem; border-radius: var(--wc-radius); border: 1px solid rgba(17,24,39,0.18); background: var(--wc-surface); color: var(--wc-primary); font-size: 0.82rem; font-weight: 600; cursor: pointer; }
.cv-meta { margin-top: 1rem; font-size: 0.88rem; color: var(--wc-muted); }
.cv-meta a { color: var(--wc-primary); text-decoration: none; }
.cv-summary { margin-top: 1.15rem; font-size: 1rem; color: var(--wc-muted); line-height: 1.72; max-width: 66ch; }
.cv-sec h2 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--wc-secondary); font-family: var(--wc-font-body); font-weight: 700; margin-bottom: 1.25rem; }
.cv-list { display: flex; flex-direction: column; gap: 1.5rem; }
.cv-row { display: grid; grid-template-columns: 155px 1fr; gap: 1.25rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(17,24,39,0.08); }
.cv-period { font-family: "IBM Plex Mono", monospace; font-size: 0.82rem; color: var(--wc-muted); padding-top: 0.15rem; }
.cv-row h3 { font-size: 1.2rem; font-weight: 600; color: var(--wc-primary); font-family: var(--wc-font-body); }
.cv-row p { margin-top: 0.4rem; font-size: 0.94rem; color: var(--wc-muted); line-height: 1.65; }
.cv-two { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2rem; background: var(--wc-surface); padding: 1.75rem; border-radius: var(--wc-radius); }
.cv-skills, .cv-edu { font-size: 0.92rem; color: var(--wc-text); line-height: 1.7; }
.cv-footer { margin-top: auto; padding-top: 1.5rem; border-top: 1px solid rgba(17,24,39,0.1); display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--wc-muted); flex-wrap: wrap; gap: 0.75rem; }
.cv-rev { opacity: 0; transform: translate3d(0, 14px, 0); transition: opacity .65s cubic-bezier(0.16,1,0.3,1), transform .65s cubic-bezier(0.16,1,0.3,1); }
.cv-rev.vis, .cv-rev.is-visible, .cv-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
@media (max-width: 720px) { .cv-row, .cv-two { grid-template-columns: 1fr; } }
@media print { .cv-print, #wc-progress, #wc-top-btn { display: none !important; } .cv-sheet { padding: 0; } }
`,
  js: `
(function () {
  var btn = document.getElementById('cv-print-btn');
  if (btn) btn.addEventListener('click', function () { window.print(); });
})();
`,
};
