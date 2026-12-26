import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const studentCleanTemplate: WebsiteTemplate = {
  manifest: {
    id: 'student-clean-001',
    name: 'Academic & Student CV',
    category: 'portfolio',
    description: 'A crisp, structured student portfolio highlighting education, academic projects, certificates, and internship contact details.',
    version: '1.0.0',
    addedAt: '2026-10-10',
    style: 'classic',
    layout: 'single-page',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#f8fafc', surface: '#ffffff', primary: '#1d4ed8', accent: '#0f172a', text: '#0f172a' },
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', required: true, default: 'Nadia Sharma', section: 'hero' },
      { name: 'degree', label: 'Program & Year', type: 'text', required: true, default: 'B.Sc. Computer Science · Class of 2027', section: 'hero' },
      { name: 'university', label: 'University / College', type: 'text', default: 'State Institute of Technology', section: 'hero' },
      { name: 'summary', label: 'About Me', type: 'textarea', default: 'Undergraduate researcher interested in human-centered computing, accessible interfaces, and embedded sensor systems. Seeking summer 2027 software engineering internships.', section: 'hero' },
      { name: 'education', label: 'Education', type: 'repeatable', section: 'education', itemLabel: 'Degree', default: [
        { year: '2023 – 2027', title: 'B.Sc. in Computer Science', school: 'State Institute of Technology', detail: 'GPA: 3.92 / 4.0 · Dean’s List (6 semesters)' },
        { year: '2021 – 2023', title: 'Higher Secondary Certificate', school: 'Central Public Academy', detail: 'Mathematics & Physics Distinction' },
      ], itemFields: [
        { name: 'year', label: 'Years', type: 'text', required: true },
        { name: 'title', label: 'Qualification', type: 'text', required: true },
        { name: 'school', label: 'Institution', type: 'text', required: true },
        { name: 'detail', label: 'Highlights', type: 'text' },
      ] },
      { name: 'projects', label: 'Academic Projects', type: 'repeatable', section: 'projects', itemLabel: 'Project', default: [
        { title: 'Campus Transit Tracker', tech: 'TypeScript · PWA', description: 'Lightweight offline timetable and stop estimator used by 400+ students.' },
        { title: 'Soil Moisture Node', tech: 'C++ · Python', description: 'Low-cost greenhouse monitoring prototype for university botany lab.' },
      ], itemFields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'tech', label: 'Tools / Subject', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
      ] },
      { name: 'certificates', label: 'Achievements & Certificates', type: 'textarea', default: 'National Hackathon Finalist (2025)\nGoogle UX Foundations Certificate\nTeaching Assistant — Data Structures & Algorithms', section: 'achievements' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, default: 'nadia.sharma@university.edu', section: 'contact' },
      { name: 'linkedin', label: 'LinkedIn URL', type: 'url', default: 'https://linkedin.com', section: 'contact' },
    ],
    sections: [
      { id: 'hero', label: 'Profile Header', defaultEnabled: true },
      { id: 'education', label: 'Education', defaultEnabled: true },
      { id: 'projects', label: 'Academic Projects', defaultEnabled: true },
      { id: 'achievements', label: 'Achievements', optional: true, defaultEnabled: true },
      { id: 'contact', label: 'Contact', defaultEnabled: true },
    ],
    features: ['responsive', 'resume-timeline', 'print-ready'],
    defaultTheme: {
      primaryColor: '#1d4ed8',
      secondaryColor: '#0f172a',
      backgroundColor: '#f8fafc',
      surfaceColor: '#ffffff',
      textColor: '#0f172a',
      mutedTextColor: '#475569',
      buttonTextColor: '#ffffff',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 8,
      sectionSpacing: 'compact',
    },
  },
  renderHtml: (ctx) => {
    const edu = list(ctx.data.education);
    const projs = list(ctx.data.projects);
    const certs = str(ctx.data.certificates).split('\n').map((s) => s.trim()).filter(Boolean);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'st-hero')}>
        <div class="st-wrap st-hero-grid">
          <div>
            <h1>${ctx.escapeHtml(str(ctx.data.name))}</h1>
            <p class="st-degree">${ctx.escapeHtml(str(ctx.data.degree))} · ${ctx.escapeHtml(str(ctx.data.university))}</p>
            <p class="st-summary">${ctx.escapeHtml(str(ctx.data.summary))}</p>
          </div>
          <div class="st-cta-col">
            <a href="mailto:${ctx.escapeAttr(ctx.data.email)}" class="st-btn">Email Me</a>
            <button type="button" class="st-btn-sec" id="stPrintBtn">Print / Save PDF</button>
          </div>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('education') && edu.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'education', 'st-sec')}>
        <div class="st-wrap">
          <h2>Education</h2>
          ${edu.map((e) => `<div class="st-item">
            <span class="st-year">${ctx.escapeHtml(e.year)}</span>
            <div><h3>${ctx.escapeHtml(e.title)}</h3><p class="st-sub">${ctx.escapeHtml(e.school)}</p>${e.detail ? `<p class="st-muted">${ctx.escapeHtml(e.detail)}</p>` : ''}</div>
          </div>`).join('')}
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('projects') && projs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'projects', 'st-sec')}>
        <div class="st-wrap">
          <h2>Academic Projects</h2>
          <div class="st-grid">
            ${projs.map((p) => `<article class="st-card">
              <h3>${ctx.escapeHtml(p.title)}</h3>
              ${p.tech ? `<p class="st-tech">${ctx.escapeHtml(p.tech)}</p>` : ''}
              <p class="st-muted">${ctx.escapeHtml(p.description)}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('achievements') && certs.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'achievements', 'st-sec')}>
        <div class="st-wrap">
          <h2>Achievements &amp; Certificates</h2>
          <ul class="st-certs">${certs.map((c) => `<li>${ctx.escapeHtml(c)}</li>`).join('')}</ul>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'st-footer')}>
        <div class="st-wrap st-foot-row">
          <span>${ctx.escapeHtml(str(ctx.data.email))}</span>
          ${ctx.data.linkedin ? `<a href="${ctx.safeUrl(ctx.data.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn &rarr;</a>` : ''}
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.st-wrap { max-width: 900px; margin: 0 auto; padding: 0 1.5rem; }
.st-hero { padding: 3.5rem 0 2.5rem; background: var(--wc-surface); border-bottom: 1px solid rgba(15,23,42,0.08); }
.st-hero-grid { display: flex; justify-content: space-between; align-items: flex-start; gap: 2rem; flex-wrap: wrap; }
.st-hero h1 { font-size: clamp(2rem, 4vw, 2.85rem); font-weight: 700; margin-bottom: 0.45rem; }
.st-degree { color: var(--wc-primary); font-weight: 600; font-size: 0.98rem; margin-bottom: 1rem; }
.st-summary { color: var(--wc-muted); max-width: 56ch; font-size: 0.98rem; }
.st-cta-col { display: flex; flex-direction: column; gap: 0.65rem; min-width: 160px; }
.st-btn { background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.7rem 1.2rem; border-radius: var(--wc-radius); text-align: center; text-decoration: none; font-size: 0.88rem; font-weight: 600; }
.st-btn-sec { background: transparent; border: 1px solid rgba(15,23,42,0.2); padding: 0.65rem 1.2rem; border-radius: var(--wc-radius); font: inherit; font-size: 0.86rem; cursor: pointer; }
.st-sec { padding: var(--wc-space) 0; border-bottom: 1px solid rgba(15,23,42,0.06); }
.st-sec h2 { font-size: 1.25rem; font-weight: 700; margin-bottom: 1.5rem; }
.st-item { display: grid; grid-template-columns: 140px 1fr; gap: 1.25rem; padding: 1rem 0; }
.st-year { font-family: "IBM Plex Mono", monospace; font-size: 0.84rem; color: var(--wc-muted); }
.st-item h3 { font-size: 1.05rem; margin-bottom: 0.2rem; }
.st-sub { font-weight: 500; font-size: 0.95rem; }
.st-muted { color: var(--wc-muted); font-size: 0.92rem; margin-top: 0.25rem; }
.st-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
.st-card { background: var(--wc-surface); padding: 1.5rem; border-radius: var(--wc-radius); border: 1px solid rgba(15,23,42,0.08); }
.st-tech { font-family: "IBM Plex Mono", monospace; font-size: 0.78rem; color: var(--wc-primary); margin: 0.35rem 0 0.6rem; }
.st-certs { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.65rem; }
.st-certs li { padding: 0.85rem 1rem; background: var(--wc-surface); border-radius: var(--wc-radius); border: 1px solid rgba(15,23,42,0.08); font-size: 0.95rem; }
.st-footer { padding: 2rem 0; font-size: 0.9rem; color: var(--wc-muted); }
.st-foot-row { display: flex; justify-content: space-between; align-items: center; }
.st-foot-row a { color: var(--wc-primary); text-decoration: none; font-weight: 600; }
@media (max-width: 680px) { .st-item, .st-grid { grid-template-columns: 1fr; } }
@media print { .st-cta-col { display: none; } }
`,
  js: `
(function () {
  var btn = document.getElementById('stPrintBtn');
  if (btn) btn.addEventListener('click', function () { window.print(); });
})();
`,
};
