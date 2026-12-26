import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const developerMinimalTemplate: WebsiteTemplate = {
  manifest: {
    id: 'developer-minimal-001',
    name: 'Minimal Developer',
    category: 'portfolio',
    description: 'A clean, fast software engineer portfolio with filterable project showcase, skill index, career timeline, and contact links.',
    version: '1.0.0',
    addedAt: '2026-10-05',
    style: 'minimal',
    layout: 'single-page',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#ffffff', surface: '#f4f4f5', primary: '#18181b', accent: '#2563eb', text: '#09090b' },
    fields: [
      { name: 'full_name', label: 'Full Name', type: 'text', required: true, default: 'Arjun Patel', section: 'hero' },
      { name: 'role', label: 'Title / Role', type: 'text', required: true, default: 'Systems & Frontend Engineer', section: 'hero' },
      { name: 'bio', label: 'Short Bio', type: 'textarea', default: 'I design reliable web applications, developer tools, and offline-first interfaces with a focus on performance and clean architecture.', section: 'hero' },
      { name: 'availability', label: 'Availability Note', type: 'text', default: 'Available for select consulting & full-time roles', section: 'hero' },
      { name: 'projects', label: 'Selected Projects', type: 'repeatable', section: 'projects', itemLabel: 'Project', default: [
        { title: 'LedgerLite', category: 'Web App', year: '2026', description: 'Local-first personal accounting tool built with TypeScript and IndexedDB.', link: 'https://github.com' },
        { title: 'GridBench CLI', category: 'Tools', year: '2025', description: 'Lightweight static asset bundler benchmark suite for CI pipelines.', link: 'https://github.com' },
        { title: 'FieldNotes Sync', category: 'Web App', year: '2025', description: 'Offline research notebook supporting Markdown export and full-text search.', link: 'https://github.com' },
        { title: 'PacketScope', category: 'Open Source', year: '2024', description: 'Browser-based JSON schema inspector and diff visualizer.', link: 'https://github.com' },
      ], itemFields: [
        { name: 'title', label: 'Project Name', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text', default: 'Web App' },
        { name: 'year', label: 'Year', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'link', label: 'URL', type: 'url' },
      ] },
      { name: 'skills', label: 'Core Skills (comma-separated)', type: 'textarea', default: 'TypeScript, React, Node.js, PostgreSQL, CSS Architecture, Web Performance, Testing, Git', section: 'skills' },
      { name: 'experience', label: 'Experience', type: 'repeatable', section: 'experience', itemLabel: 'Role', default: [
        { period: '2023 – Present', company: 'Northwind Digital', role: 'Senior Frontend Engineer', summary: 'Led migration to modular React architecture and cut initial load time by 42%.' },
        { period: '2020 – 2023', company: 'Beacon Labs', role: 'Software Engineer', summary: 'Built real-time analytics views and automated static documentation generators.' },
      ], itemFields: [
        { name: 'period', label: 'Period', type: 'text', required: true },
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'role', label: 'Role', type: 'text', required: true },
        { name: 'summary', label: 'Summary', type: 'textarea' },
      ] },
      { name: 'email', label: 'Contact Email', type: 'email', required: true, default: 'arjun@example.com', section: 'contact' },
      { name: 'github', label: 'GitHub URL', type: 'url', default: 'https://github.com', section: 'contact' },
      { name: 'linkedin', label: 'LinkedIn URL', type: 'url', default: 'https://linkedin.com', section: 'contact' },
    ],
    sections: [
      { id: 'nav', label: 'Navigation', defaultEnabled: true },
      { id: 'hero', label: 'Introduction', defaultEnabled: true },
      { id: 'projects', label: 'Projects', defaultEnabled: true },
      { id: 'skills', label: 'Skills', optional: true, defaultEnabled: true },
      { id: 'experience', label: 'Experience', optional: true, defaultEnabled: true },
      { id: 'contact', label: 'Contact', defaultEnabled: true },
    ],
    features: ['responsive', 'animations', 'filterable-grid', 'resume-timeline', '3d-webgl'],
    threejs: true,
    defaultTheme: {
      primaryColor: '#18181b',
      secondaryColor: '#2563eb',
      backgroundColor: '#ffffff',
      surfaceColor: '#f4f4f5',
      textColor: '#09090b',
      mutedTextColor: '#52525b',
      buttonTextColor: '#ffffff',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 6,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const name = str(ctx.data.full_name, 'Developer Name');
    const projects = list(ctx.data.projects);
    const categories = Array.from(new Set(projects.map((p) => str(p.category, 'Work'))));
    const skills = str(ctx.data.skills).split(',').map((s) => s.trim()).filter(Boolean);
    const exp = list(ctx.data.experience);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('nav')) {
      parts.push(`<nav ${secAttr(ctx, 'nav', 'dv-nav')}>
        <div class="dv-wrap dv-nav-in">
          <a href="#hero" class="dv-brand">${ctx.escapeHtml(name)}</a>
          <div class="dv-links">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>`);
    }

    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<header ${secAttr(ctx, 'hero', 'dv-hero wc-three-host')} data-wc-three-host>
        <div class="dv-wrap dv-hero-grid">
          <div class="dv-hero-copy">
            <p class="dv-kicker">${ctx.escapeHtml(str(ctx.data.role))}</p>
            <h1>${ctx.escapeHtml(str(ctx.data.bio))}</h1>
            ${ctx.data.availability ? `<p class="dv-avail">${ctx.escapeHtml(ctx.data.availability)}</p>` : ''}
            <div class="dv-actions">
              <a href="#projects" class="dv-btn">View Projects</a>
              <a href="mailto:${ctx.escapeAttr(ctx.data.email)}" class="dv-btn-ghost">Get in touch</a>
            </div>
          </div>
          <div class="dv-3d-stage" aria-hidden="true">
            <div class="wc-three-mount wc-three-interactive" data-wc-three="code-constellation" aria-hidden="true"></div>
          </div>
        </div>
      </header>`);
    }

    if (ctx.isSectionEnabled('projects')) {
      parts.push(`<section ${secAttr(ctx, 'projects', 'dv-sec')}>
        <div class="dv-wrap">
          <div class="dv-sec-head">
            <h2>Selected Work</h2>
            <div class="dv-filters" id="dvFilters">
              <button type="button" data-filter="all" class="active">All</button>
              ${categories.map((c) => `<button type="button" data-filter="${ctx.escapeAttr(c)}">${ctx.escapeHtml(c)}</button>`).join('')}
            </div>
          </div>
          <div class="dv-grid">
            ${projects.map((p) => `<article class="dv-card" data-cat="${ctx.escapeAttr(str(p.category, 'Work'))}">
              <div class="dv-card-top"><span>${ctx.escapeHtml(str(p.category, 'Work'))}</span><span>${ctx.escapeHtml(p.year)}</span></div>
              <h3>${ctx.escapeHtml(p.title)}</h3>
              <p>${ctx.escapeHtml(p.description)}</p>
              ${p.link ? `<a href="${ctx.safeUrl(p.link)}" target="_blank" rel="noopener noreferrer">View project &rarr;</a>` : ''}
            </article>`).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('skills') && skills.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'skills', 'dv-sec dv-surface')}>
        <div class="dv-wrap">
          <h2>Technical Stack</h2>
          <div class="dv-skills">${skills.map((s) => `<span>${ctx.escapeHtml(s)}</span>`).join('')}</div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('experience') && exp.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'experience', 'dv-sec')}>
        <div class="dv-wrap">
          <h2>Experience</h2>
          <div class="dv-list">
            ${exp.map((e) => `<div class="dv-row">
              <div class="dv-period">${ctx.escapeHtml(e.period)}</div>
              <div><h3>${ctx.escapeHtml(e.role)} · ${ctx.escapeHtml(e.company)}</h3><p>${ctx.escapeHtml(e.summary)}</p></div>
            </div>`).join('')}
          </div>
        </div>
      </section>`);
    }

    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<footer ${secAttr(ctx, 'contact', 'dv-footer')}>
        <div class="dv-wrap dv-foot-in">
          <div>
            <h2>Let&rsquo;s build something dependable.</h2>
            <a class="dv-mail" href="mailto:${ctx.escapeAttr(ctx.data.email)}">${ctx.escapeHtml(str(ctx.data.email))}</a>
          </div>
          <div class="dv-socials">
            ${ctx.data.github ? `<a href="${ctx.safeUrl(ctx.data.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
            ${ctx.data.linkedin ? `<a href="${ctx.safeUrl(ctx.data.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : ''}
          </div>
        </div>
      </footer>`);
    }
    return parts.join('\n');
  },
  css: `
.dv-wrap { max-width: 1040px; margin: 0 auto; padding: 0 1.5rem; }
.dv-nav { border-bottom: 1px solid rgba(0,0,0,0.08); padding: 1.1rem 0; background: var(--wc-bg); position: sticky; top: 0; z-index: 10; }
.dv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.dv-brand { font-weight: 700; text-decoration: none; font-size: 0.95rem; }
.dv-links { display: flex; gap: 1.5rem; font-size: 0.9rem; color: var(--wc-muted); }
.dv-links a { text-decoration: none; }
.dv-links a:hover { color: var(--wc-text); }
.dv-hero { padding: calc(var(--wc-space) * 0.9) 0 calc(var(--wc-space) * 0.85); }
.dv-hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2.5rem; align-items: center; }
.dv-hero-copy { position: relative; z-index: 2; }
.dv-3d-stage { position: relative; width: 100%; height: clamp(240px, 32vw, 340px); border-radius: var(--wc-radius); background: radial-gradient(circle at 50% 50%, rgba(37,99,235,0.06) 0%, transparent 72%); overflow: hidden; }
.dv-kicker { font-family: "IBM Plex Mono", monospace; font-size: 0.85rem; color: var(--wc-secondary); margin-bottom: 1.25rem; }
.dv-hero h1 { font-size: clamp(1.8rem, 3.8vw, 2.85rem); font-weight: 600; letter-spacing: -0.025em; max-width: 24ch; line-height: 1.2; }
.dv-avail { margin-top: 1.25rem; color: var(--wc-muted); font-size: 0.95rem; }
.dv-actions { margin-top: 2rem; display: flex; gap: 0.85rem; flex-wrap: wrap; }
.dv-btn { background: var(--wc-primary); color: var(--wc-btn-text); padding: 0.75rem 1.4rem; border-radius: var(--wc-radius); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
.dv-btn-ghost { border: 1px solid rgba(0,0,0,0.18); padding: 0.75rem 1.4rem; border-radius: var(--wc-radius); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
.dv-sec { padding: var(--wc-space) 0; border-top: 1px solid rgba(0,0,0,0.06); }
.dv-surface { background: var(--wc-surface); }
.dv-sec-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem; }
.dv-sec h2 { font-size: 1.5rem; font-weight: 600; }
.dv-filters { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.dv-filters button { background: transparent; border: 1px solid rgba(0,0,0,0.12); padding: 0.4rem 0.9rem; border-radius: var(--wc-radius); font: inherit; font-size: 0.82rem; cursor: pointer; color: var(--wc-muted); }
.dv-filters button.active { background: var(--wc-primary); color: var(--wc-btn-text); border-color: var(--wc-primary); }
.dv-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
.dv-card { border: 1px solid rgba(0,0,0,0.1); border-radius: var(--wc-radius); padding: 1.5rem; display: flex; flex-direction: column; gap: 0.65rem; background: var(--wc-bg); transition: transform 0.25s cubic-bezier(0.16,1,0.3,1), border-color 0.25s ease; }
.dv-card:hover { transform: translateY(-4px); border-color: var(--wc-secondary); }
.dv-card-top { display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 0.76rem; color: var(--wc-muted); }
.dv-card h3 { font-size: 1.15rem; font-weight: 600; }
.dv-card p { font-size: 0.92rem; color: var(--wc-muted); flex: 1; }
.dv-card a { font-size: 0.86rem; color: var(--wc-secondary); text-decoration: none; font-weight: 500; margin-top: 0.5rem; }
.dv-skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; margin-top: 1.5rem; }
.dv-skills span { font-family: "IBM Plex Mono", monospace; font-size: 0.85rem; padding: 0.75rem 0; border-bottom: 1px solid rgba(0,0,0,0.1); }
.dv-list { margin-top: 1.5rem; }
.dv-row { display: grid; grid-template-columns: 180px 1fr; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
.dv-period { font-family: "IBM Plex Mono", monospace; font-size: 0.85rem; color: var(--wc-muted); }
.dv-row h3 { font-size: 1.05rem; margin-bottom: 0.4rem; }
.dv-row p { font-size: 0.93rem; color: var(--wc-muted); }
.dv-footer { padding: var(--wc-space) 0; border-top: 1px solid rgba(0,0,0,0.08); }
.dv-foot-in { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
.dv-mail { display: inline-block; margin-top: 0.75rem; font-size: clamp(1.2rem, 2.5vw, 1.8rem); font-weight: 600; color: var(--wc-secondary); text-decoration: none; }
.dv-socials { display: flex; gap: 1.5rem; font-size: 0.92rem; }
.dv-socials a { text-decoration: none; border-bottom: 1px solid currentColor; padding-bottom: 2px; }
@media (max-width: 820px) {
  .dv-hero-grid { grid-template-columns: 1fr; }
  .dv-3d-stage { height: 220px; }
}
@media (max-width: 720px) {
  .dv-grid, .dv-skills, .dv-row { grid-template-columns: 1fr; }
}
`,
  js: `
(function () {
  var bar = document.getElementById('dvFilters');
  if (!bar) return;
  var buttons = bar.querySelectorAll('button');
  var cards = document.querySelectorAll('.dv-card');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat');
        card.style.display = (filter === 'all' || cat === filter) ? 'flex' : 'none';
      });
    });
  });
})();
`,
};
