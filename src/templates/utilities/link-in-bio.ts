import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const linkInBioTemplate: WebsiteTemplate = {
  manifest: {
    id: 'link-in-bio-001',
    name: 'Digital Card & Link Hub',
    category: 'utilities',
    description: 'Clean mobile-first digital business card and link-in-bio page with monogram avatar, animated link stack, copy-email button, and contact note.',
    style: 'minimal',
    layout: 'centered',
    version: '1.0.0',
    addedAt: '2026-12-25',
    supportsSingleHtml: true,
    features: ['responsive', 'animations', 'social-links'],
    thumbnailPalette: {
      bg: '#F3F4F6',
      surface: '#FFFFFF',
      primary: '#111827',
      accent: '#0F766E',
      text: '#111827',
    },
    defaultTheme: {
      primaryColor: '#111827',
      secondaryColor: '#0F766E',
      backgroundColor: '#F3F4F6',
      surfaceColor: '#FFFFFF',
      textColor: '#111827',
      mutedTextColor: '#4B5563',
      buttonTextColor: '#FFFFFF',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 12,
      sectionSpacing: 'compact',
    },
    sections: [
      { id: 'profile', label: 'Profile Header', defaultEnabled: true },
      { id: 'links', label: 'Featured Links', defaultEnabled: true },
      { id: 'contact', label: 'Direct Contact & Footer', defaultEnabled: true },
    ],
    fields: [
      { name: 'initials', label: 'Monogram Initials', type: 'text', section: 'profile', default: 'AF' },
      { name: 'full_name', label: 'Full Name', type: 'text', required: true, section: 'profile', default: 'Arpan Fouzdar' },
      { name: 'role', label: 'Role / Tagline', type: 'text', section: 'profile', default: 'Product Designer & Web Developer' },
      { name: 'bio', label: 'Short Bio', type: 'textarea', section: 'profile', default: 'Building clean offline-first web tools, thoughtful interfaces, and fast static sites.' },
      {
        name: 'links',
        label: 'Links',
        type: 'repeatable',
        section: 'links',
        itemLabel: 'Link',
        itemFields: [
          { name: 'label', label: 'Button Label', type: 'text', required: true, default: 'Portfolio Website' },
          { name: 'hint', label: 'Subtitle', type: 'text', default: 'Selected projects & case studies' },
          { name: 'url', label: 'URL', type: 'url', default: 'https://example.com' },
        ],
        default: [
          { label: 'Selected Portfolio', hint: 'Interfaces, systems & launches', url: 'https://example.com' },
          { label: 'Open-Source Work', hint: 'Templates & lightweight utilities', url: 'https://github.com' },
          { label: 'Book a Consultation', hint: '30-minute project intro call', url: 'https://example.com/contact' },
          { label: 'Download Resume (PDF)', hint: 'Updated 2026 edition', url: 'https://example.com/resume' },
        ],
      },
      { name: 'email', label: 'Direct Email', type: 'email', section: 'contact', default: 'hello@example.com' },
      { name: 'location', label: 'Location Note', type: 'text', section: 'contact', default: 'Based in India · Available worldwide' },
    ],
  },
  assets: [],
  renderHtml: (ctx) => {
    const initials = ctx.escapeHtml(str(ctx.data.initials, 'AF').slice(0, 3));
    const name = ctx.escapeHtml(str(ctx.data.full_name, 'Your Name'));
    const role = ctx.escapeHtml(str(ctx.data.role));
    const bio = ctx.escapeHtml(str(ctx.data.bio));
    const email = str(ctx.data.email);
    const links = list(ctx.data.links);

    const profile = ctx.isSectionEnabled('profile')
      ? `<header ${secAttr(ctx, 'profile', 'lb-head lb-rev')}>
          <div class="lb-avatar" aria-hidden="true">${initials}</div>
          <h1>${name}</h1>
          <p class="lb-role">${role}</p>
          <p class="lb-bio">${bio}</p>
        </header>`
      : '';

    const linkList = ctx.isSectionEnabled('links') && links.length
      ? `<main ${secAttr(ctx, 'links', 'lb-links')}>
          ${links.map((l, idx) => {
            const url = ctx.safeUrl(str(l.url)) || '#';
            return `<a class="lb-link lb-rev" style="transition-delay:${idx * 0.06}s" href="${ctx.escapeAttr(url)}" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>${ctx.escapeHtml(str(l.label))}</strong>
                ${str(l.hint) ? `<small>${ctx.escapeHtml(str(l.hint))}</small>` : ''}
              </span>
              <span class="lb-arrow" aria-hidden="true">&nearr;</span>
            </a>`;
          }).join('')}
        </main>`
      : '';

    const contact = ctx.isSectionEnabled('contact')
      ? `<footer ${secAttr(ctx, 'contact', 'lb-footer lb-rev')}>
          ${email ? `<button type="button" class="lb-copy" id="lb-copy-btn" data-copy-email="${ctx.escapeAttr(email)}">Copy Email · ${ctx.escapeHtml(email)}</button>` : ''}
          <p class="lb-loc">${ctx.escapeHtml(str(ctx.data.location))}</p>
        </footer>`
      : '';

    return `<div class="lb-shell">${profile}${linkList}${contact}</div>`;
  },
  css: `
@keyframes lbPop { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
.lb-shell { width: 100%; max-width: 520px; margin: 0 auto; padding: 3.5rem 1.25rem 3rem; display: flex; flex-direction: column; gap: 1.75rem; min-height: 100vh; justify-content: center; }
.lb-head { text-align: center; }
.lb-avatar { width: 76px; height: 76px; margin: 0 auto 1.15rem; border-radius: 999px; background: var(--wc-primary); color: var(--wc-btn-text); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.35rem; letter-spacing: 0.04em; animation: lbPop .55s cubic-bezier(0.16,1,0.3,1); }
.lb-head h1 { font-size: 1.65rem; font-weight: 700; letter-spacing: -0.02em; }
.lb-role { margin-top: 0.25rem; font-size: 0.9rem; font-weight: 600; color: var(--wc-secondary); }
.lb-bio { margin: 0.7rem auto 0; max-width: 38ch; font-size: 0.92rem; color: var(--wc-muted); line-height: 1.6; }
.lb-links { display: flex; flex-direction: column; gap: 0.75rem; }
.lb-link { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1rem 1.2rem; background: var(--wc-surface); border: 1px solid rgba(17,24,39,0.1); border-radius: var(--wc-radius); text-decoration: none; color: var(--wc-text); transition: transform .2s cubic-bezier(0.16,1,0.3,1), border-color .2s ease; }
.lb-link:hover { transform: translateY(-2px); border-color: var(--wc-secondary); }
.lb-link strong { display: block; font-size: 0.95rem; font-weight: 600; }
.lb-link small { display: block; margin-top: 0.15rem; font-size: 0.8rem; color: var(--wc-muted); }
.lb-arrow { font-size: 1rem; color: var(--wc-secondary); flex-shrink: 0; }
.lb-footer { text-align: center; padding-top: 0.5rem; }
.lb-copy { padding: 0.7rem 1.2rem; border-radius: 999px; border: 1px solid rgba(17,24,39,0.16); background: var(--wc-surface); color: var(--wc-primary); font-size: 0.82rem; font-weight: 600; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
.lb-copy:hover { background: var(--wc-primary); color: var(--wc-btn-text); }
.lb-loc { margin-top: 0.9rem; font-size: 0.8rem; color: var(--wc-muted); }
.lb-rev { opacity: 0; transform: translate3d(0, 14px, 0); transition: opacity .6s cubic-bezier(0.16,1,0.3,1), transform .6s cubic-bezier(0.16,1,0.3,1); }
.lb-rev.vis, .lb-rev.is-visible, .lb-rev.wc-in-view { opacity: 1; transform: translate3d(0,0,0); }
`,
  js: `
(function () {
  var btn = document.getElementById('lb-copy-btn');
  if (!btn) return;
  var orig = btn.textContent;
  btn.addEventListener('click', function () {
    var email = btn.getAttribute('data-copy-email') || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(function () {});
    }
    btn.textContent = 'Copied: ' + email;
    setTimeout(function () { btn.textContent = orig; }, 2200);
  });
})();
`,
};
