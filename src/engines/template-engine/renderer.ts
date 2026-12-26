import { ProjectRecord, SectionConfig, TemplateRenderContext, ThemeSettings, WebsiteTemplate } from '../../types';
import { escapeAttr, escapeHtml, safeUrl } from '../../utils/sanitize';

const FONT_STACK_MAP: Record<string, string> = {
  'Editorial Serif': 'Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, serif',
  'Classic Serif': '"Times New Roman", Times, Georgia, serif',
  'Modern Sans': '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  'Geometric Sans': '"Trebuchet MS", "Avenir Next", "Century Gothic", -apple-system, sans-serif',
  'Humanist Sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  'Technical Mono': '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};

export const AVAILABLE_FONTS = Object.keys(FONT_STACK_MAP);

export function getFontCssStack(fontName: string): string {
  return FONT_STACK_MAP[fontName] ?? FONT_STACK_MAP['Modern Sans'];
}

const SPACING_MAP: Record<ThemeSettings['sectionSpacing'], string> = {
  compact: '3.25rem',
  normal: '5rem',
  relaxed: '7rem',
};

export function buildThemeCssVars(theme: ThemeSettings): string {
  const headingStack = getFontCssStack(theme.headingFont);
  const bodyStack = getFontCssStack(theme.bodyFont);
  const spacing = SPACING_MAP[theme.sectionSpacing] ?? SPACING_MAP.normal;
  const radius = Math.max(0, Math.min(32, Number(theme.borderRadius) || 0));

  return `:root {
  --wc-primary: ${sanitizeColor(theme.primaryColor, '#0f172a')};
  --wc-secondary: ${sanitizeColor(theme.secondaryColor, '#3b82f6')};
  --wc-bg: ${sanitizeColor(theme.backgroundColor, '#ffffff')};
  --wc-surface: ${sanitizeColor(theme.surfaceColor, '#f8fafc')};
  --wc-text: ${sanitizeColor(theme.textColor, '#0f172a')};
  --wc-muted: ${sanitizeColor(theme.mutedTextColor, '#64748b')};
  --wc-btn-text: ${sanitizeColor(theme.buttonTextColor, '#ffffff')};
  --wc-font-heading: ${headingStack};
  --wc-font-body: ${bodyStack};
  --wc-radius: ${radius}px;
  --wc-space: ${spacing};
}
`;
}

function sanitizeColor(input: string, fallback: string): string {
  if (typeof input !== 'string') return fallback;
  const trimmed = input.trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(trimmed)) return trimmed;
  if (/^(rgb|rgba|hsl|hsla)\([0-9.,\s%/]+\)$/i.test(trimmed)) return trimmed;
  return fallback;
}

/**
 * Safe placeholder interpolation for user strings (never uses eval or Function).
 * Replaces {{key}} with escaped values.
 */
export function interpolateSafe(templateStr: string, values: Record<string, unknown>): string {
  return templateStr.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_match, key: string) => {
    const val = values[key];
    return val === undefined || val === null ? '' : escapeHtml(val);
  });
}

export function createRenderContext(
  project: ProjectRecord,
  options: {
    isPreview: boolean;
    imageResolver?: (value: unknown, fallback?: string) => string;
  }
): TemplateRenderContext {
  const sectionMap = new Map<string, SectionConfig>();
  project.sections.forEach((s) => sectionMap.set(s.id, s));

  const defaultImageResolver = (value: unknown, fallback = ''): string => {
    if (typeof value === 'string' && value.trim()) {
      const trimmed = value.trim();
      const stored = project.images[trimmed];
      if (stored) return stored.dataUrl;
      if (trimmed.startsWith('data:image/')) return trimmed;
      if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
        return trimmed;
      }
    }
    return fallback;
  };

  return {
    data: project.data,
    theme: project.theme,
    sections: project.sections,
    images: project.images,
    isPreview: options.isPreview,
    resolveImage: options.imageResolver ?? defaultImageResolver,
    siteTitle: project.siteTitle?.trim() || project.name,
    siteDescription: project.siteDescription?.trim() || '',
    isSectionEnabled: (id: string) => {
      const s = sectionMap.get(id);
      return s ? s.enabled : true;
    },
    sectionOrder: (id: string) => {
      const s = sectionMap.get(id);
      return s ? s.order : 99;
    },
    sectionLayout: (id: string) => {
      const s = sectionMap.get(id);
      return s?.layout || 'default';
    },
    sectionBgClass: (id: string) => {
      const bg = sectionMap.get(id)?.background || 'default';
      if (bg === 'surface') return 'wc-bg-surface';
      if (bg === 'accent') return 'wc-bg-accent';
      return '';
    },
    escapeHtml,
    escapeAttr,
    safeUrl,
  };
}

export function buildBaseUtilityCss(): string {
  return `
*, *::before, *::after { box-sizing: border-box; }
html {
  scroll-behavior: smooth;
  min-height: 100%;
  overflow-x: clip;
}
body {
  margin: 0;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
  background-color: var(--wc-bg);
  color: var(--wc-text);
  font-family: var(--wc-font-body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
:focus-visible {
  outline: 2px solid var(--wc-secondary);
  outline-offset: 2px;
}
h1, h2, h3, h4, h5 { font-family: var(--wc-font-heading); line-height: 1.15; margin: 0; text-wrap: balance; }
p { margin: 0; }
img { max-width: 100%; display: block; }
svg { max-width: 100%; }
a { color: inherit; }
.wc-flow {
  display: flex;
  flex-direction: column;
  flex: 1 0 auto;
  width: 100%;
  overflow-x: clip;
}
.wc-flow > header,
.wc-flow > main,
.wc-flow > section,
.wc-flow > footer {
  width: 100%;
  flex-shrink: 0;
}
.wc-flow > footer:last-child,
.wc-flow > :last-child > footer:last-child {
  margin-top: auto;
}
.wc-bg-surface { background-color: var(--wc-surface) !important; }
.wc-bg-accent { background-color: var(--wc-primary) !important; color: var(--wc-btn-text) !important; }
.wc-bg-accent p, .wc-bg-accent .wc-muted { color: rgba(255,255,255,0.82) !important; }
.wc-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }

/* Global Studio Motion Layer — GPU-composited transform & opacity only */
@keyframes wcAutoFadeUp {
  from { opacity: 0.01; transform: translate3d(0, 18px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes wcHeroRise {
  from { opacity: 0.01; transform: translate3d(0, 22px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes wcHeroImageIn {
  from { opacity: 0.01; transform: scale(1.045); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes wcRipple {
  from { transform: scale(0); opacity: 0.35; }
  to { transform: scale(3.2); opacity: 0; }
}
@keyframes wcFloatSoft {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -6px, 0); }
}
#wc-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--wc-primary), var(--wc-secondary));
  transform-origin: 0 50%;
  transform: scaleX(0);
  z-index: 9998;
  pointer-events: none;
  opacity: 0.92;
}
#wc-top-btn {
  position: fixed;
  right: 18px;
  bottom: 18px;
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 1px solid rgba(128,128,128,0.28);
  background: var(--wc-bg);
  color: var(--wc-primary);
  box-shadow: 0 6px 20px rgba(0,0,0,0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 9997;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(0, 14px, 0) scale(0.92);
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.16,1,0.3,1), background-color 0.2s ease, color 0.2s ease;
  font-size: 16px;
  line-height: 1;
}
#wc-top-btn.is-shown {
  opacity: 1;
  pointer-events: auto;
  transform: translate3d(0, 0, 0) scale(1);
}
#wc-top-btn:hover {
  background: var(--wc-primary);
  color: var(--wc-btn-text);
  transform: translate3d(0, -3px, 0) scale(1.04);
}
.wc-anim-item {
  opacity: 0;
  transform: translate3d(0, 24px, 0);
  transition: opacity 0.68s cubic-bezier(0.16,1,0.3,1), transform 0.68s cubic-bezier(0.16,1,0.3,1);
  transition-delay: var(--wc-delay, 0s);
}
.wc-anim-item.wc-in-view {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
.wc-card-anim {
  opacity: 0;
  transform: translate3d(0, 20px, 0) scale(0.985);
  transition: opacity 0.58s cubic-bezier(0.16,1,0.3,1), transform 0.58s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease;
  transition-delay: var(--wc-delay, 0s);
}
.wc-card-anim.wc-in-view {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}
.wc-hero-stagger {
  animation: wcHeroRise 0.72s cubic-bezier(0.16,1,0.3,1) both;
  animation-delay: var(--wc-delay, 0s);
}
.wc-hero-img-anim {
  animation: wcHeroImageIn 0.95s cubic-bezier(0.16,1,0.3,1) both;
}
.wc-parallax-img {
  will-change: transform;
  transform-origin: center center;
}
.wc-ripple-host {
  position: relative;
  overflow: hidden;
  transition: transform 0.18s cubic-bezier(0.16,1,0.3,1), opacity 0.18s ease, background-color 0.2s ease, border-color 0.2s ease;
}
.wc-ripple-host:active {
  transform: scale(0.975);
}
.wc-ripple {
  position: absolute;
  border-radius: 999px;
  background: currentColor;
  pointer-events: none;
  transform: scale(0);
  animation: wcRipple 0.55s cubic-bezier(0.16,1,0.3,1) forwards;
}
.wc-nav-active {
  color: var(--wc-secondary) !important;
  font-weight: 600;
  opacity: 1 !important;
}
.wc-flow img {
  transition: transform 0.55s cubic-bezier(0.16,1,0.3,1), filter 0.35s ease;
}
.wc-flow [data-lightbox]:hover {
  transform: scale(1.028);
  filter: brightness(1.03);
}
.wc-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(10, 10, 12, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  z-index: 10000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.wc-lightbox.is-open {
  opacity: 1;
  pointer-events: auto;
}
.wc-lightbox img {
  max-width: min(1040px, 94vw);
  max-height: 86vh;
  border-radius: var(--wc-radius);
  object-fit: contain;
  transform: scale(0.95);
  transition: transform 0.32s cubic-bezier(0.16,1,0.3,1);
}
.wc-lightbox.is-open img { transform: scale(1); }
.wc-lightbox-close {
  position: absolute;
  top: 18px;
  right: 22px;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.3);
  background: rgba(0,0,0,0.45);
  color: #fff;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.wc-lightbox-close:hover {
  transform: rotate(90deg);
  background: rgba(0,0,0,0.72);
}
.wc-flow details summary { cursor: pointer; list-style: none; }
.wc-flow details summary::-webkit-details-marker { display: none; }
.wc-flow details[open] .wc-faq-body { animation: wcAutoFadeUp 0.32s cubic-bezier(0.16,1,0.3,1); }
@media (prefers-reduced-motion: reduce) {
  #wc-progress { display: none; }
  #wc-top-btn, .wc-anim-item, .wc-card-anim, .wc-hero-stagger, .wc-hero-img-anim, .wc-lightbox, .wc-lightbox img, .wc-flow img {
    transition: none !important;
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
}

export function buildMotionRuntimeJs(): string {
  return `
(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealSel = '.wc-anim-item, .wc-card-anim, .hw-reveal, .bb-rev, .rb-rev, .si-rev, .gn-rev, .mb-rev, .ed-rev, .mu-rev, .sa-rev, .bh-rev, .lb-rev, .an-rev, .ws-rev, .bk-rev, .ar-rev, .np-rev, .oc-rev, .cv-rev';

  // Progress bar
  var bar = document.createElement('div');
  bar.id = 'wc-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // Floating back-to-top button
  var topBtn = document.createElement('button');
  topBtn.id = 'wc-top-btn';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&#8593;';
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
  document.body.appendChild(topBtn);

  // Auto-enhance sections, hero choreography, and staggered cards across EVERY template
  var flow = document.querySelector('.wc-flow');
  var hasCustomReveal = flow && Boolean(flow.querySelector('.hw-reveal, .bb-rev, .rb-rev, .si-rev, .gn-rev, .mb-rev, .ed-rev, .mu-rev, .sa-rev, .bh-rev, .lb-rev, .an-rev, .ws-rev, .bk-rev, .ar-rev, .np-rev, .oc-rev, .cv-rev'));
  if (flow && !prefersReduced) {
    if (!hasCustomReveal) {
      var sections = flow.querySelectorAll(':scope > section, :scope > main > section, :scope > footer');
      sections.forEach(function (sec, idx) {
        if (idx > 0 && sec.getBoundingClientRect().top > window.innerHeight * 0.85) {
          sec.classList.add('wc-anim-item');
        }
        var cards = sec.querySelectorAll('article, figure, details');
        cards.forEach(function (card, cIdx) {
          if (card.getBoundingClientRect().top > window.innerHeight * 0.72) {
            card.style.setProperty('--wc-delay', Math.min(cIdx * 0.06, 0.36).toFixed(2) + 's');
            card.classList.add('wc-card-anim');
          }
        });
      });
    }

    // Stagger hero heading, lead text, and hero action group softly on arrival
    var heroRoot = flow.querySelector(':scope > header, :scope > section:first-of-type, :scope > div > header:first-of-type');
    if (heroRoot) {
      var heroItems = heroRoot.querySelectorAll('h1, h1 + p, h1 ~ div > a, h1 ~ a');
      heroItems.forEach(function (el, i) {
        if (!el.closest('nav') && !el.matches(revealSel)) {
          el.style.setProperty('--wc-delay', (i * 0.08).toFixed(2) + 's');
          el.classList.add('wc-hero-stagger');
        }
      });
      var heroImg = heroRoot.querySelector('img');
      if (heroImg && getComputedStyle(heroImg).position !== 'absolute') {
        heroImg.classList.add('wc-hero-img-anim');
      }
    }

    // Tactile click ripple on primary buttons and submit buttons
    flow.querySelectorAll('button, a[class*="btn"], a[class*="cta"]').forEach(function (el) {
      if (el.id === 'wc-top-btn' || el.classList.contains('wc-lightbox-close')) return;
      if (getComputedStyle(el).position === 'static') el.classList.add('wc-ripple-host');
      el.addEventListener('pointerdown', function (e) {
        var r = el.getBoundingClientRect();
        var size = Math.max(r.width, r.height, 40);
        var wave = document.createElement('span');
        wave.className = 'wc-ripple';
        wave.style.width = size + 'px';
        wave.style.height = size + 'px';
        wave.style.left = (e.clientX - r.left - size / 2) + 'px';
        wave.style.top = (e.clientY - r.top - size / 2) + 'px';
        el.appendChild(wave);
        setTimeout(function () { wave.remove(); }, 600);
      });
    });
  }

  // Subtle parallax targets (full-bleed hero backdrop images)
  var parallaxImgs = [];
  if (flow && !prefersReduced) {
    flow.querySelectorAll(':scope > header > img, :scope > section:first-of-type > img, :scope > div > header > img').forEach(function (img) {
      if (getComputedStyle(img).position === 'absolute') {
        img.classList.add('wc-parallax-img');
        parallaxImgs.push(img);
      }
    });
  }

  // In-page navigation scroll-spy
  var spyLinks = [];
  if (flow) {
    flow.querySelectorAll('nav a[href^="#"]').forEach(function (a) {
      var id = (a.getAttribute('href') || '').slice(1);
      var target = id ? document.getElementById(id) : null;
      if (target) spyLinks.push({ link: a, target: target });
    });
  }

  // Animated count-up for any [data-count-to] stat
  function runCounter(el) {
    if (el.getAttribute('data-counted') === '1') return;
    el.setAttribute('data-counted', '1');
    var end = parseFloat(el.getAttribute('data-count-to') || '0');
    var suffix = el.getAttribute('data-count-suffix') || '';
    var prefix = el.getAttribute('data-count-prefix') || '';
    var decimals = (el.getAttribute('data-count-to') || '').indexOf('.') >= 0 ? 1 : 0;
    if (prefersReduced || !isFinite(end)) {
      el.textContent = prefix + end.toLocaleString() + suffix;
      return;
    }
    var startTs = performance.now();
    var dur = 1100;
    function step(now) {
      var t = Math.min(1, (now - startTs) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = end * eased;
      el.textContent = prefix + (decimals ? val.toFixed(1) : Math.round(val).toLocaleString()) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function getScrollY() {
    return window.pageYOffset || window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  function markVisible(el) {
    el.classList.add('is-visible', 'vis', 'wc-in-view');
    if (el.hasAttribute('data-count-to')) runCounter(el);
    el.querySelectorAll('[data-count-to]').forEach(runCounter);
  }

  function revealInViewport() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var scrollBottom = getScrollY() + vh;
    var docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    var nearBottom = scrollBottom >= docHeight - 140;
    document.querySelectorAll(revealSel).forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (nearBottom || rect.top <= vh + 110) {
        markVisible(el);
      }
    });
    document.querySelectorAll('[data-count-to]').forEach(function (el) {
      if (nearBottom || el.getBoundingClientRect().top <= vh + 60) runCounter(el);
    });
  }

  if (prefersReduced) {
    document.querySelectorAll(revealSel).forEach(markVisible);
    document.querySelectorAll('[data-count-to]').forEach(runCounter);
  } else {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.02, rootMargin: '0px 0px 80px 0px' });
      document.querySelectorAll(revealSel).forEach(function (el) { io.observe(el); });
    }
    // Immediate & scroll safety net so elements never stay stuck invisible (prevents blank gaps!)
    revealInViewport();
    setTimeout(revealInViewport, 250);
    setTimeout(revealInViewport, 950);
    window.addEventListener('resize', revealInViewport, { passive: true });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = getScrollY();
      var docH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight || 1);
      var max = Math.max(1, docH - (window.innerHeight || 1));
      var pct = Math.max(0, Math.min(1, y / max));
      if (!prefersReduced) {
        bar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
        if (parallaxImgs.length && y < 1200) {
          var shift = (y * 0.14).toFixed(1);
          parallaxImgs.forEach(function (img) {
            img.style.transform = 'translate3d(0, ' + shift + 'px, 0) scale(1.06)';
          });
        }
      }
      if (y > 380) {
        topBtn.classList.add('is-shown');
      } else {
        topBtn.classList.remove('is-shown');
      }
      if (spyLinks.length) {
        var current = null;
        for (var i = 0; i < spyLinks.length; i++) {
          if (spyLinks[i].target.getBoundingClientRect().top <= 160) current = spyLinks[i].link;
        }
        spyLinks.forEach(function (item) {
          item.link.classList.toggle('wc-nav-active', item.link === current);
        });
      }
      if (!prefersReduced) revealInViewport();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Optional Lightbox for any image marked [data-lightbox]
  var lbImages = document.querySelectorAll('[data-lightbox]');
  if (lbImages.length > 0) {
    var lb = document.createElement('div');
    lb.className = 'wc-lightbox';
    lb.innerHTML = '<button type="button" class="wc-lightbox-close" aria-label="Close preview">&times;</button><img alt="Expanded photo" />';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var closeBtn = lb.querySelector('.wc-lightbox-close');
    function closeLb() { lb.classList.remove('is-open'); }
    closeBtn.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
    lbImages.forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () {
        lbImg.src = img.getAttribute('src') || '';
        lbImg.alt = img.getAttribute('alt') || 'Expanded photo';
        lb.classList.add('is-open');
      });
    });
  }

  // Offline .ics Save-to-Calendar button handler for any [data-ics-title]
  document.querySelectorAll('[data-ics-title]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var title = btn.getAttribute('data-ics-title') || 'Wedding Celebration';
      var dateRaw = (btn.getAttribute('data-ics-date') || '').replace(/[^0-9]/g, '').slice(0, 8);
      if (dateRaw.length !== 8) return;
      var loc = btn.getAttribute('data-ics-location') || '';
      var ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//WebCraft Studio//Event//EN',
        'BEGIN:VEVENT',
        'DTSTART;VALUE=DATE:' + dateRaw,
        'SUMMARY:' + title.replace(/[\\r\\n]/g, ' '),
        'LOCATION:' + loc.replace(/[\\r\\n]/g, ' '),
        'DESCRIPTION:Saved from wedding invitation created with WebCraft Studio.',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\\r\\n');
      var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  });
})();
`;
}

export function buildCompleteDocument(
  template: WebsiteTemplate,
  project: ProjectRecord,
  options: {
    inlineAssets: boolean;
    imageResolver?: (value: unknown, fallback?: string) => string;
    cssPath?: string;
    jsPath?: string;
    isPreview?: boolean;
  }
): { html: string; css: string; js: string } {
  const ctx = createRenderContext(project, {
    isPreview: options.isPreview ?? false,
    imageResolver: options.imageResolver,
  });

  const bodyInner = template.renderHtml(ctx);
  const fullCss = `${buildThemeCssVars(project.theme)}\n${buildBaseUtilityCss()}\n${template.css}`;
  const fullJs = `${buildMotionRuntimeJs()}\n${template.js}`;
  const title = escapeHtml(ctx.siteTitle);
  const desc = escapeAttr(ctx.siteDescription || `Created with WebCraft Studio`);

  const styleBlock = options.inlineAssets
    ? `<style>\n${fullCss}\n</style>`
    : `<link rel="stylesheet" href="${escapeAttr(options.cssPath ?? 'css/style.css')}" />`;

  const scriptBlock = options.inlineAssets
    ? `<script>\n${fullJs}\n</script>`
    : `<script src="${escapeAttr(options.jsPath ?? 'js/script.js')}" defer></script>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta name="generator" content="WebCraft Studio — Created by Arpan Fouzdar" />
  ${styleBlock}
</head>
<body>
  <div class="wc-flow">
${bodyInner}
  </div>
  ${scriptBlock}
</body>
</html>`;

  return { html, css: fullCss, js: fullJs };
}
