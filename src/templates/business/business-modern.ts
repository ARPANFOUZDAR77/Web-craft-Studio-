import { WebsiteTemplate } from '../../types';
import { list, secAttr, str } from '../helpers';

export const businessModernTemplate: WebsiteTemplate = {
  manifest: {
    id: 'business-modern-001',
    name: 'Modern Business',
    category: 'business',
    description: 'A dependable corporate and local service website with services grid, transparent plans, client testimonials, and business hours.',
    version: '1.0.0',
    addedAt: '2026-10-12',
    style: 'minimal',
    layout: 'single-page',
    supportsSingleHtml: true,
    thumbnailPalette: { bg: '#ffffff', surface: '#f1f5f9', primary: '#0f172a', accent: '#0284c7', text: '#0f172a' },
    fields: [
      { name: 'business_name', label: 'Business Name', type: 'text', required: true, default: 'Harbor Advisory Group', section: 'hero' },
      { name: 'headline', label: 'Main Headline', type: 'text', required: true, default: 'Practical financial clarity for growing small businesses.', section: 'hero' },
      { name: 'subheadline', label: 'Supporting Text', type: 'textarea', default: 'We help independent founders, clinics, and studios streamline bookkeeping, forecast cash flow, and prepare for tax season without the jargon.', section: 'hero' },
      { name: 'services', label: 'Services', type: 'repeatable', section: 'services', itemLabel: 'Service', default: [
        { title: 'Monthly Bookkeeping', description: 'Clean reconciliations, expense categorization, and monthly reports delivered on time.' },
        { title: 'Cash Flow Planning', description: 'Clear 90-day forecasts so you can hire, expand, and invest with confidence.' },
        { title: 'Tax Preparation', description: 'Year-round compliance planning and stress-free annual filings.' },
      ], itemFields: [
        { name: 'title', label: 'Service Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ] },
      { name: 'testimonial_quote', label: 'Client Testimonial', type: 'textarea', default: 'Switching to Harbor gave us back six hours every week and completely eliminated end-of-quarter surprises.', section: 'testimonial' },
      { name: 'testimonial_author', label: 'Client Name & Company', type: 'text', default: 'Hannah Brooks — Owner, Brooks Dental Studio', section: 'testimonial' },
      { name: 'hours', label: 'Business Hours', type: 'text', default: 'Mon–Fri: 9:00 AM – 6:00 PM · Sat by appointment', section: 'contact' },
      { name: 'phone', label: 'Phone Number', type: 'text', default: '(555) 234-8910', section: 'contact' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, default: 'hello@harboradvisory.example', section: 'contact' },
      { name: 'address', label: 'Office Address', type: 'text', default: '210 Bayview Plaza, Suite 400, Seattle', section: 'contact' },
    ],
    sections: [
      { id: 'nav', label: 'Header', defaultEnabled: true },
      { id: 'hero', label: 'Hero Banner', defaultEnabled: true },
      { id: 'services', label: 'Services', defaultEnabled: true },
      { id: 'testimonial', label: 'Testimonial', optional: true, defaultEnabled: true },
      { id: 'contact', label: 'Contact & Hours', defaultEnabled: true },
      { id: 'footer', label: 'Footer', defaultEnabled: true },
    ],
    features: ['responsive', 'services-grid', 'testimonials'],
    defaultTheme: {
      primaryColor: '#0f172a',
      secondaryColor: '#0284c7',
      backgroundColor: '#ffffff',
      surfaceColor: '#f1f5f9',
      textColor: '#0f172a',
      mutedTextColor: '#475569',
      buttonTextColor: '#ffffff',
      headingFont: 'Modern Sans',
      bodyFont: 'Modern Sans',
      borderRadius: 8,
      sectionSpacing: 'normal',
    },
  },
  renderHtml: (ctx) => {
    const biz = str(ctx.data.business_name, 'Business Name');
    const services = list(ctx.data.services);
    const parts: string[] = [];

    if (ctx.isSectionEnabled('nav')) {
      parts.push(`<header ${secAttr(ctx, 'nav', 'bz-nav')}>
        <div class="bz-wrap bz-nav-in">
          <a href="#hero" class="bz-brand">${ctx.escapeHtml(biz)}</a>
          <div class="bz-links"><a href="#services">Services</a><a href="#testimonial">Clients</a><a href="#contact" class="bz-nav-cta">Contact Us</a></div>
        </div>
      </header>`);
    }
    if (ctx.isSectionEnabled('hero')) {
      parts.push(`<section ${secAttr(ctx, 'hero', 'bz-hero')}>
        <div class="bz-wrap">
          <h1>${ctx.escapeHtml(str(ctx.data.headline))}</h1>
          <p class="bz-lead">${ctx.escapeHtml(str(ctx.data.subheadline))}</p>
          <div class="bz-actions"><a href="#contact" class="bz-btn">Schedule a Call</a><a href="#services" class="bz-btn-out">Our Services</a></div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('services') && services.length > 0) {
      parts.push(`<section ${secAttr(ctx, 'services', 'bz-sec bz-surface')}>
        <div class="bz-wrap">
          <h2>How We Help</h2>
          <div class="bz-grid">
            ${services.map((s, idx) => `<div class="bz-card"><span class="bz-num">0${idx + 1}</span><h3>${ctx.escapeHtml(s.title)}</h3><p>${ctx.escapeHtml(s.description)}</p></div>`).join('')}
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('testimonial') && ctx.data.testimonial_quote) {
      parts.push(`<section ${secAttr(ctx, 'testimonial', 'bz-sec')}>
        <div class="bz-wrap bz-quote-wrap">
          <blockquote>&ldquo;${ctx.escapeHtml(str(ctx.data.testimonial_quote))}&rdquo;</blockquote>
          <p class="bz-author">${ctx.escapeHtml(str(ctx.data.testimonial_author))}</p>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('contact')) {
      parts.push(`<section ${secAttr(ctx, 'contact', 'bz-sec bz-dark')}>
        <div class="bz-wrap bz-contact-grid">
          <div>
            <h2>Get in Touch</h2>
            <p class="bz-dmuted">${ctx.escapeHtml(str(ctx.data.hours))}</p>
          </div>
          <div class="bz-details">
            <p><strong>Email:</strong> <a href="mailto:${ctx.escapeAttr(ctx.data.email)}">${ctx.escapeHtml(str(ctx.data.email))}</a></p>
            <p><strong>Phone:</strong> ${ctx.escapeHtml(str(ctx.data.phone))}</p>
            <p><strong>Address:</strong> ${ctx.escapeHtml(str(ctx.data.address))}</p>
          </div>
        </div>
      </section>`);
    }
    if (ctx.isSectionEnabled('footer')) {
      parts.push(`<footer ${secAttr(ctx, 'footer', 'bz-footer')}><div class="bz-wrap">&copy; ${new Date().getFullYear()} ${ctx.escapeHtml(biz)}. All rights reserved.</div></footer>`);
    }
    return parts.join('\n');
  },
  css: `
.bz-wrap { max-width: 1120px; margin: 0 auto; padding: 0 1.5rem; }
.bz-nav { border-bottom: 1px solid rgba(15,23,42,0.08); padding: 1.15rem 0; background: var(--wc-bg); }
.bz-nav-in { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.bz-brand { font-weight: 700; font-size: 1.05rem; text-decoration: none; }
.bz-links { display: flex; align-items: center; gap: 1.5rem; font-size: 0.9rem; }
.bz-links a { text-decoration: none; color: var(--wc-muted); }
.bz-nav-cta { background: var(--wc-primary); color: var(--wc-btn-text) !important; padding: 0.5rem 1rem; border-radius: var(--wc-radius); font-weight: 600; }
.bz-hero { padding: calc(var(--wc-space) * 1.15) 0; }
.bz-hero h1 { font-size: clamp(2.1rem, 4.8vw, 3.6rem); font-weight: 700; letter-spacing: -0.025em; max-width: 18ch; margin-bottom: 1.25rem; }
.bz-lead { font-size: 1.1rem; color: var(--wc-muted); max-width: 58ch; margin-bottom: 2rem; }
.bz-actions { display: flex; gap: 0.9rem; flex-wrap: wrap; }
.bz-btn { background: var(--wc-secondary); color: #fff; padding: 0.85rem 1.7rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; font-size: 0.95rem; }
.bz-btn-out { border: 1px solid rgba(15,23,42,0.2); padding: 0.85rem 1.7rem; border-radius: var(--wc-radius); text-decoration: none; font-weight: 600; font-size: 0.95rem; }
.bz-sec { padding: var(--wc-space) 0; }
.bz-surface { background: var(--wc-surface); }
.bz-sec h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 700; margin-bottom: 2rem; }
.bz-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.bz-card { background: var(--wc-bg); padding: 2rem; border-radius: var(--wc-radius); border: 1px solid rgba(15,23,42,0.08); }
.bz-num { font-family: "IBM Plex Mono", monospace; font-size: 0.82rem; color: var(--wc-secondary); font-weight: 600; }
.bz-card h3 { font-size: 1.2rem; margin: 0.75rem 0 0.6rem; }
.bz-card p { font-size: 0.94rem; color: var(--wc-muted); }
.bz-quote-wrap { max-width: 760px; text-align: center; }
.bz-quote-wrap blockquote { font-family: var(--wc-font-heading); font-size: clamp(1.35rem, 2.8vw, 1.9rem); line-height: 1.4; margin: 0 0 1.25rem; }
.bz-author { color: var(--wc-muted); font-size: 0.95rem; font-weight: 500; }
.bz-dark { background: var(--wc-primary); color: #fff; }
.bz-contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; align-items: start; }
.bz-dmuted { color: rgba(255,255,255,0.75); margin-top: 0.75rem; }
.bz-details { display: grid; gap: 0.8rem; font-size: 0.98rem; }
.bz-details a { color: #7dd3fc; }
.bz-footer { padding: 1.75rem 0; font-size: 0.85rem; color: var(--wc-muted); border-top: 1px solid rgba(15,23,42,0.08); }
@media (max-width: 760px) { .bz-grid, .bz-contact-grid { grid-template-columns: 1fr; } }
`,
  js: `/* Business landing page */`,
};
