import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const tuitionCentreTemplate: WebsiteTemplate = {
  manifest: {
    id: 'tuition-centre-001',
    name: 'Tuition & Coaching Centre',
    category: 'education',
    description: 'An approachable education center website with courses, faculty list, notice board, and clear admission contact details.',
    version: '1.0.0',
    addedAt: '2026-10-20',
    style: 'classic',
    layout: 'single-page',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#ffffff', surface: '#eff6ff', primary: '#1e3a8a', accent: '#0f766e', text: '#0f172a' },
    fields: [
      { name: 'institute_name', label: 'Institution Name', type: 'text', required: true, default: 'BrightPath Study Centre', section: 'hero' },
      { name: 'headline', label: 'Headline', type: 'text', required: true, default: 'Focused mentoring in Mathematics, Physics & Computer Science.', section: 'hero' },
      { name: 'intro', label: 'Introduction', type: 'textarea', default: 'Small batches of 15 students, weekly concept assessments, and dedicated doubt-clearing sessions for grades 9 through 12.', section: 'hero' },
      { name: 'courses', label: 'Programs & Courses', type: 'repeatable', section: 'courses', itemLabel: 'Course', default: [
        { title: 'Mathematics Foundation', level: 'Grades 9 – 10', schedule: 'Mon, Wed, Fri · 5:00 PM' },
        { title: 'Physics & Mechanics', level: 'Grades 11 – 12', schedule: 'Tue, Thu, Sat · 4:30 PM' },
        { title: 'Computer Science (Python)', level: 'Grades 9 – 12', schedule: 'Weekends · 10:00 AM' },
      ], itemFields: [
        { name: 'title', label: 'Course Name', type: 'text', required: true },
        { name: 'level', label: 'Grade / Level', type: 'text' },
        { name: 'schedule', label: 'Schedule', type: 'text' },
      ] },
      { name: 'faculty', label: 'Faculty Members', type: 'repeatable', section: 'faculty', itemLabel: 'Teacher', default: [
        { name: 'Dr. Ananya Roy', role: 'Senior Mathematics Mentor · 14 years exp.' },
        { name: 'Rajesh Nair', role: 'Physics & Lab Coordinator · 11 years exp.' },
      ], itemFields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'role', label: 'Subject & Experience', type: 'text' },
      ] },
      { name: 'notice', label: 'Admission Notice', type: 'textarea', default: 'New academic batch admissions open. Visit our front desk between 3:00 PM and 7:00 PM to book a diagnostic session.', section: 'admissions' },
      { name: 'phone', label: 'Contact Phone', type: 'text', default: '(555) 602-3411', section: 'admissions' },
      { name: 'address', label: 'Campus Address', type: 'text', default: '45 College Avenue, 2nd Floor', section: 'admissions' },
    ],
    sections: [
      { id: 'hero', label: 'Header Banner', defaultEnabled: true },
      { id: 'courses', label: 'Courses & Batches', defaultEnabled: true },
      { id: 'faculty', label: 'Faculty', optional: true, defaultEnabled: true },
      { id: 'admissions', label: 'Notices & Admissions', defaultEnabled: true },
    ],
    features: ['responsive', 'course-grid', 'notice-board'],
    defaultTheme: {
      primaryColor: '#1e3a8a',
      secondaryColor: '#0f766e',
      backgroundColor: '#ffffff',
      surfaceColor: '#eff6ff',
      textColor: '#0f172a',
      mutedTextColor: '#475569',
      buttonTextColor: '#ffffff',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 10,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const name = str(ctx.data.institute_name, 'Study Centre');
    const courses = list(ctx.data.courses);
    const faculty = list(ctx.data.faculty);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'tc-hero')}>
        <div class="tc-wrap">
          <div class="tc-topbar"><strong>${ctx.escapeHtml(name)}</strong><a href="#admissions">Admissions</a></div>
          <h1>${ctx.escapeHtml(str(ctx.data.headline))}</h1>
          <p>${ctx.escapeHtml(str(ctx.data.intro))}</p>
          <a href="#courses" class="tc-btn">Explore Courses</a>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('courses') && courses.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'courses', 'tc-sec')}>
        <div class="tc-wrap">
          <h2>Available Batches</h2>
          <div class="tc-grid">
            ${courses.map((c) => `<article class="tc-card">
              <span class="tc-level">${ctx.escapeHtml(c.level)}</span>
              <h3>${ctx.escapeHtml(c.title)}</h3>
              <p>${ctx.escapeHtml(c.schedule)}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('faculty') && faculty.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'faculty', 'tc-sec tc-surface')}>
        <div class="tc-wrap">
          <h2>Meet the Faculty</h2>
          <div class="tc-fac-grid">
            ${faculty.map((f) => `<div class="tc-fac"><h3>${ctx.escapeHtml(f.name)}</h3><p>${ctx.escapeHtml(f.role)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('admissions')) {
      parts.push(`<footer ${secAttr(ctx, 'admissions', 'tc-sec tc-dark')}>
        <div class="tc-wrap tc-adm">
          <div><h2>Admission Notice</h2><p>${ctx.escapeHtml(str(ctx.data.notice))}</p></div>
          <div class="tc-contact"><p><strong>Phone:</strong> ${ctx.escapeHtml(str(ctx.data.phone))}</p><p><strong>Address:</strong> ${ctx.escapeHtml(str(ctx.data.address))}</p></div>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.tc-wrap { max-width: 1080px; margin: 0 auto; padding: 0 1.5rem; }
.tc-hero { background: var(--wc-surface); padding: 1.5rem 0 var(--wc-space); }
.tc-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; font-size: 0.95rem; }
.tc-topbar a { color: var(--wc-primary); font-weight: 600; text-decoration: none; }
.tc-hero h1 { font-size: clamp(2rem, 4.5vw, 3.2rem); font-weight: 700; max-width: 22ch; margin-bottom: 1rem; color: var(--wc-primary); }
.tc-hero p { font-size: 1.05rem; color: var(--wc-muted); max-width: 58ch; margin-bottom: 2rem; }
.tc-btn { display: inline-block; background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.85rem 1.7rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; }
.tc-sec { padding: var(--wc-space) 0; }
.tc-surface { background: var(--wc-surface); }
.tc-sec h2 { font-size: 1.6rem; font-weight: 700; margin-bottom: 1.75rem; }
.tc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.tc-card { border: 1px solid rgba(15,23,42,0.1); border-radius: var(--wc-radius); padding: 1.5rem; background: #fff; }
.tc-level { font-size: 0.78rem; font-weight: 600; color: var(--wc-secondary); }
.tc-card h3 { font-size: 1.15rem; margin: 0.5rem 0; }
.tc-card p { color: var(--wc-muted); font-size: 0.9rem; }
.tc-fac-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.tc-fac { padding: 1.25rem 0; border-bottom: 1px solid rgba(15,23,42,0.12); }
.tc-fac p { color: var(--wc-muted); font-size: 0.92rem; margin-top: 0.3rem; }
.tc-dark { background: var(--wc-primary); color: #fff; }
.tc-adm { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2rem; }
.tc-adm p { color: rgba(255,255,255,0.85); }
.tc-contact { display: grid; gap: 0.65rem; align-content: center; }
@media (max-width: 740px) { .tc-grid, .tc-fac-grid, .tc-adm { grid-template-columns: 1fr; } }
`,
  js: `/* Tuition centre */`,
};
