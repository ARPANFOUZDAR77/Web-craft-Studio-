import React, { useState } from 'react';
import { WebsiteTemplate } from '../../types';

interface TemplateThumbnailProps {
  template: WebsiteTemplate;
  className?: string;
}

/**
 * Renders a faithful, lightweight visual preview card tailored to each template's
 * real layout archetype, color palette, typography, and bundled photograph.
 */
export const TemplateThumbnail: React.FC<TemplateThumbnailProps> = ({ template, className = '' }) => {
  const { manifest } = template;
  const p = manifest.thumbnailPalette;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(manifest.thumbnailImage) && !imgFailed;

  const isSerif = manifest.defaultTheme.headingFont.toLowerCase().includes('serif');
  const titleFontStyle = isSerif ? { fontFamily: 'Georgia, serif' } : undefined;

  if (showPhoto && manifest.id === 'photographer-dark-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/45" />
        <div className="relative z-10 h-full flex flex-col justify-between p-4">
          <div className="flex justify-between items-center text-[9px] text-white/80 tracking-wide">
            <span>{manifest.name}</span>
            <span>Archive · Inquiries</span>
          </div>
          <div>
            <div className="text-lg font-normal text-white leading-tight" style={titleFontStyle}>
              Soren Lindqvist
            </div>
            <div className="mt-1 text-[9px] text-white/70">Landscape &amp; Documentary</div>
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'bengali-rajbari-royal-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0807]/92 via-[#0d0807]/45 to-[#0d0807]/55" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-4">
          <div className="text-[7.5px] font-semibold tracking-wider" style={{ color: p.primary }}>
            শুভ বিবাহ · Royal Heritage
          </div>
          <div className="text-base leading-tight mt-1 text-white font-medium" style={titleFontStyle}>
            Sohini &amp; Arnab
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="h-[1px] w-6" style={{ backgroundColor: p.primary }} />
            <span className="w-1.5 h-1.5 rotate-45 inline-block" style={{ backgroundColor: p.primary }} />
            <span className="h-[1px] w-6" style={{ backgroundColor: p.primary }} />
          </div>
          <div className="mt-1.5 text-[7px] text-amber-100/80 tracking-wider uppercase">
            North Kolkata · Rajbari Biye
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'wedding-elegant-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="pt-3 pb-1.5 px-3 text-center">
          <div className="text-[7px] font-semibold tracking-wider" style={{ color: p.accent }}>
            ॥ श्री गणेशाय नमः ॥
          </div>
          <div className="text-sm leading-tight mt-0.5 font-medium" style={{ ...titleFontStyle, color: p.primary }}>
            Ananya &amp; Rohan
          </div>
          <div
            className="mx-auto mt-1 w-14 h-3 rounded-sm text-[6.5px] flex items-center justify-center font-medium text-white"
            style={{ backgroundColor: p.primary }}
          >
            Shubh Vivah
          </div>
        </div>
        <div className="flex-1 px-4 pb-2 min-h-0">
          <div className="w-full h-full p-[3px] border rounded-t-full overflow-hidden" style={{ borderColor: p.accent }}>
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover rounded-t-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'bengali-bibaho-classic-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div
          className="h-2 w-full shrink-0"
          style={{ background: `linear-gradient(90deg, ${p.primary} 0%, ${p.primary} 72%, ${p.accent} 72%, ${p.accent} 100%)` }}
        />
        <div className="flex-1 grid grid-cols-12 gap-2.5 p-3 items-center min-h-0">
          <div className="col-span-6 flex flex-col gap-1">
            <div className="text-[7px] font-semibold tracking-wide" style={{ color: p.primary }}>
              ॥ শুভ বিবাহ ॥
            </div>
            <div className="text-sm leading-tight font-medium" style={{ ...titleFontStyle, color: p.primary }}>
              Ishita &amp; Sourav
            </div>
            <div className="text-[7px] opacity-75">Lal-Paar-Shada · Kolkata</div>
            <div
              className="mt-1 h-3.5 w-14 rounded-sm text-[6.5px] font-semibold flex items-center justify-center text-white"
              style={{ backgroundColor: p.primary }}
            >
              Nimantran
            </div>
          </div>
          <div className="col-span-6 h-full max-h-[118px] p-[2px] border rounded-sm overflow-hidden" style={{ borderColor: p.accent }}>
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="h-1 w-full shrink-0" style={{ backgroundColor: p.accent }} />
      </div>
    );
  }

  if (showPhoto && manifest.id === 'south-indian-muhurtham-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div
          className="h-2 w-full shrink-0"
          style={{ background: `linear-gradient(90deg, ${p.primary} 0%, ${p.accent} 50%, ${p.primary} 100%)` }}
        />
        <div className="flex-1 grid grid-cols-12 gap-2.5 p-3 items-center min-h-0">
          <div className="col-span-6 flex flex-col gap-1">
            <div className="text-[6.5px] uppercase tracking-[0.12em] font-semibold" style={{ color: p.accent }}>
              Shubha Muhurtham
            </div>
            <div className="text-sm leading-tight font-medium" style={{ ...titleFontStyle, color: p.primary }}>
              Kavya &amp; Karthik
            </div>
            <div className="text-[7px] opacity-75">Mylapore · Chennai</div>
            <div
              className="mt-1 h-3.5 w-14 rounded-sm text-[6.5px] font-semibold flex items-center justify-center text-white"
              style={{ backgroundColor: p.primary }}
            >
              Sadhya &amp; Vows
            </div>
          </div>
          <div className="col-span-6 h-full max-h-[118px] p-[2px] border rounded-t-full overflow-hidden" style={{ borderColor: p.accent }}>
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover rounded-t-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'garden-nikah-pastel-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="pt-3 pb-1.5 px-3 text-center">
          <div className="text-[7px] font-semibold tracking-wider" style={{ color: p.accent }}>
            Bismillah
          </div>
          <div className="text-sm leading-tight mt-0.5 font-medium" style={{ ...titleFontStyle, color: p.primary }}>
            Zoya &amp; Ayaan
          </div>
          <div
            className="mx-auto mt-1 px-2 h-3 w-fit rounded-sm text-[6.5px] flex items-center justify-center font-medium text-white"
            style={{ backgroundColor: p.primary }}
          >
            Nikah &amp; Walima
          </div>
        </div>
        <div className="flex-1 px-5 pb-2 min-h-0">
          <div className="w-full h-full p-[3px] border rounded-t-full overflow-hidden" style={{ borderColor: p.accent }}>
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover rounded-t-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'minimal-botanical-wedding-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-between p-3.5 text-center select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div>
          <div className="text-[6.5px] uppercase tracking-[0.18em] opacity-70">Sonoma Valley</div>
          <div className="text-sm leading-tight mt-0.5 font-normal" style={{ ...titleFontStyle, color: p.primary }}>
            Clara &amp; Julian
          </div>
        </div>
        <div className="w-3/4 flex-1 mt-2 min-h-0 overflow-hidden border p-[2px]" style={{ borderColor: 'rgba(128,128,128,0.22)' }}>
          <img
            src={manifest.thumbnailImage}
            alt={`${manifest.name} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.layout === 'split-hero' && manifest.id === 'travel-agency-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-end p-4">
          <div className="text-[8px] uppercase tracking-[0.16em] text-amber-200 font-semibold">
            Wayfarer Trails
          </div>
          <div className="text-base text-white leading-tight mt-0.5 max-w-[180px]" style={titleFontStyle}>
            Slow coastal journeys.
          </div>
          <div className="mt-2 h-4 w-20 rounded text-[8px] font-semibold flex items-center justify-center text-white" style={{ backgroundColor: p.accent }}>
            Itineraries
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'boutique-resort-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161c17]/88 via-[#161c17]/22 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-end p-4">
          <div className="text-[7px] uppercase tracking-[0.16em] text-amber-200 font-semibold">
            Udaipur · Sanctuary
          </div>
          <div className="text-base text-white leading-tight mt-0.5" style={titleFontStyle}>
            Villa Solis Courtyard
          </div>
          <div className="mt-1 text-[8px] text-white/75">12 private suites &amp; reflecting pool</div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'indie-musician-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141512]/95 via-[#141512]/65 to-[#141512]/20" />
        <div className="relative z-10 h-full flex flex-col justify-center p-4 max-w-[68%]">
          <div className="text-[7px] font-semibold tracking-wider" style={{ color: p.primary }}>
            New LP · Late Tungsten
          </div>
          <div className="text-base text-white leading-tight mt-0.5" style={titleFontStyle}>
            Alder &amp; Pine
          </div>
          <div className="mt-2 flex items-center gap-1">
            {[4, 10, 6, 12, 8].map((h, i) => (
              <span key={i} className="w-[3px] rounded-full" style={{ height: `${h}px`, backgroundColor: p.primary }} />
            ))}
            <span className="ml-1.5 text-[7px] text-white/70">EPK &amp; Tour Dates</span>
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'golden-anniversary-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-between p-3 text-center select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div>
          <div className="text-[6.5px] uppercase tracking-[0.16em] font-semibold" style={{ color: p.accent }}>
            25 Years Together
          </div>
          <div className="text-sm leading-tight mt-0.5 font-medium" style={{ ...titleFontStyle, color: p.primary }}>
            Meera &amp; Devraj
          </div>
        </div>
        <div className="w-1/2 flex-1 mt-1.5 min-h-0 p-[2px] border rounded-t-full overflow-hidden" style={{ borderColor: p.accent }}>
          <img
            src={manifest.thumbnailImage}
            alt={`${manifest.name} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover rounded-t-full"
          />
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'editorial-journal-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col p-3.5 select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="flex justify-between items-center text-[7px] pb-1.5 border-b" style={{ borderColor: p.primary }}>
          <span className="font-bold" style={titleFontStyle}>Northlight Review</span>
          <span style={{ color: p.accent }}>Issue 14</span>
        </div>
        <div className="flex-1 grid grid-cols-12 gap-2.5 pt-2.5 items-center min-h-0">
          <div className="col-span-6 space-y-1">
            <div className="text-xs leading-tight font-medium" style={titleFontStyle}>
              Spaces designed for quiet thinking.
            </div>
            <div className="text-[6.5px] opacity-65">Essays · Visuals · Archive</div>
          </div>
          <div className="col-span-6 h-full max-h-[104px] overflow-hidden rounded-sm">
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'saas-launch-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden grid grid-cols-12 gap-2.5 p-3.5 items-center select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="col-span-5 flex flex-col gap-1.5">
          <div className="text-[7px] font-semibold" style={{ color: p.accent }}>Cadence Notes</div>
          <div className="text-xs font-bold leading-tight">Clear project notes without sprawl.</div>
          <div className="mt-1 h-3.5 w-16 rounded text-[6.5px] font-semibold flex items-center justify-center text-white" style={{ backgroundColor: p.accent }}>
            Early Access
          </div>
        </div>
        <div className="col-span-7 h-full max-h-[116px] overflow-hidden rounded-md border border-slate-200">
          <img
            src={manifest.thumbnailImage}
            alt={`${manifest.name} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'wellness-studio-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f261f]/86 via-[#1f261f]/28 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-between p-3.5">
          <div className="text-[7px] font-semibold uppercase tracking-[0.14em] text-amber-100/90">
            Sora Movement House
          </div>
          <div>
            <div className="text-sm text-white leading-tight max-w-[180px]" style={titleFontStyle}>
              Breathe slower. Move with quiet strength.
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[6.5px] text-white/80">
              <span>Morning Vinyasa</span>
              <span>·</span>
              <span>Pilates</span>
              <span>·</span>
              <span>Breathwork</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'artisan-bakery-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col p-3 select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="flex justify-between items-center text-[7px] pb-1.5 border-b" style={{ borderColor: 'rgba(60,36,21,0.18)' }}>
          <span className="font-bold tracking-wide" style={{ ...titleFontStyle, color: p.primary }}>Hearth &amp; Rye</span>
          <span style={{ color: p.accent }}>Daily Bake</span>
        </div>
        <div className="flex-1 grid grid-cols-12 gap-2.5 pt-2 items-center min-h-0">
          <div className="col-span-5 flex flex-col gap-1">
            <div className="text-xs leading-tight font-medium" style={titleFontStyle}>
              Loaves baked before dawn.
            </div>
            <div className="text-[6.5px] opacity-70">Sourdough · Croissants</div>
            <div
              className="mt-1 h-3.5 w-14 rounded-sm text-[6.5px] font-semibold flex items-center justify-center text-white"
              style={{ backgroundColor: p.primary }}
            >
              Bake Menu
            </div>
          </div>
          <div className="col-span-7 h-full max-h-[104px] overflow-hidden rounded-sm">
            <img
              src={manifest.thumbnailImage}
              alt={`${manifest.name} preview`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'architecture-firm-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <img
          src={manifest.thumbnailImage}
          alt={`${manifest.name} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/30" />
        <div className="relative z-10 h-full flex flex-col justify-between p-3.5">
          <div className="flex justify-between items-center text-[7px] uppercase tracking-[0.14em] text-white/80">
            <span>Kora Architects</span>
            <span>Works · Process</span>
          </div>
          <div className="pt-2 border-t border-white/25 flex items-end justify-between gap-2">
            <div className="text-sm text-white leading-tight max-w-[165px]" style={titleFontStyle}>
              Quiet structures shaped by daylight.
            </div>
            <span className="text-[6.5px] text-white/75 uppercase tracking-wider shrink-0">01 / 03</span>
          </div>
        </div>
      </div>
    );
  }

  if (showPhoto && manifest.id === 'nonprofit-community-001') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden grid grid-cols-12 gap-2.5 p-3.5 items-center select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="col-span-6 flex flex-col gap-1.5">
          <div className="text-[7px] font-semibold uppercase tracking-[0.12em]" style={{ color: p.accent }}>
            GreenRoots Collective
          </div>
          <div className="text-xs font-semibold leading-tight" style={titleFontStyle}>
            Growing healthier neighborhoods together.
          </div>
          <div className="flex gap-2 pt-0.5 text-[6.5px] font-semibold tabular-nums" style={{ color: p.primary }}>
            <span>14 Gardens</span>
            <span>·</span>
            <span>420 Volunteers</span>
          </div>
        </div>
        <div className="col-span-6 h-full max-h-[112px] overflow-hidden rounded-md">
          <img
            src={manifest.thumbnailImage}
            alt={`${manifest.name} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  if (showPhoto) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden grid grid-cols-12 gap-2.5 p-3.5 items-center select-none ${className}`}
        style={{ backgroundColor: p.bg, color: p.text }}
      >
        <div className="col-span-5 flex flex-col gap-1.5">
          <div className="text-[8px] font-semibold uppercase tracking-wider" style={{ color: p.accent }}>
            {manifest.category}
          </div>
          <div className="text-sm font-semibold leading-tight" style={{ ...titleFontStyle, color: p.text }}>
            {manifest.name}
          </div>
          <div className="space-y-1 mt-0.5 opacity-45">
            <div className="h-1 w-full rounded" style={{ backgroundColor: p.text }} />
            <div className="h-1 w-4/5 rounded" style={{ backgroundColor: p.text }} />
          </div>
          <div
            className="mt-1.5 h-4 w-14 rounded-sm text-[7px] font-semibold flex items-center justify-center"
            style={{ backgroundColor: p.primary, color: manifest.defaultTheme.buttonTextColor }}
          >
            Explore
          </div>
        </div>
        <div className="col-span-7 h-full max-h-[124px] overflow-hidden rounded-sm">
          <img
            src={manifest.thumbnailImage}
            alt={`${manifest.name} preview`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  // Distinct typographic / architectural mockups for non-photo templates
  if (manifest.layout === 'split-hero' && manifest.id === 'birthday-modern-001') {
    return (
      <div className={`w-full h-full grid grid-cols-12 gap-3 p-4 items-center select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="col-span-7 space-y-2">
          <div className="text-[8px] font-bold" style={{ color: p.primary }}>You&rsquo;re invited</div>
          <div className="text-base font-extrabold leading-none">Maya is Turning 30!</div>
          <div className="h-1 w-4/5 rounded opacity-30" style={{ backgroundColor: p.text }} />
          <div className="h-4 w-16 rounded-md text-[7px] text-white font-semibold flex items-center justify-center" style={{ backgroundColor: p.primary }}>RSVP</div>
        </div>
        <div className="col-span-5 h-full rounded-lg flex flex-col items-center justify-center" style={{ backgroundColor: p.accent, color: '#fff' }}>
          <span className="text-3xl font-extrabold leading-none" style={{ color: p.primary }}>30</span>
          <span className="text-[7px] opacity-75 mt-1">April 24</span>
        </div>
      </div>
    );
  }

  if (manifest.id === 'link-in-bio-001') {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center p-4 gap-1.5 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: p.primary }}>
          AF
        </div>
        <div className="text-[9px] font-bold">Arpan Fouzdar</div>
        <div className="w-3/4 space-y-1 mt-0.5">
          {['Portfolio', 'Open-Source', 'Contact'].map((l) => (
            <div key={l} className="w-full py-1 px-2 rounded border text-[7px] font-medium flex justify-between" style={{ backgroundColor: p.surface, borderColor: 'rgba(17,24,39,0.12)' }}>
              <span>{l}</span>
              <span style={{ color: p.accent }}>&nearr;</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (manifest.id === 'online-course-001') {
    return (
      <div className={`w-full h-full flex flex-col justify-between p-3.5 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="flex justify-between items-center text-[7px]">
          <span className="font-semibold uppercase tracking-[0.12em]" style={{ color: p.accent }}>6-Week Live Cohort</span>
          <span className="font-mono opacity-75 tabular-nums">$290</span>
        </div>
        <div className="my-1">
          <div className="text-sm font-bold leading-tight text-white" style={titleFontStyle}>
            Modern Frontend Craft
          </div>
          <div className="text-[6.5px] opacity-65 mt-0.5">6 live studio builds · Syllabus</div>
        </div>
        <div className="space-y-1">
          {['W1 · Foundations & Grids', 'W2 · Design Systems', 'W3 · Motion & Polish'].map((row) => (
            <div
              key={row}
              className="px-2 py-1 rounded text-[6.5px] flex justify-between items-center border"
              style={{ backgroundColor: p.surface, borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <span>{row}</span>
              <span style={{ color: p.accent }}>+</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (manifest.id === 'resume-cv-001') {
    return (
      <div className={`w-full h-full flex flex-col p-3.5 gap-2 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="flex justify-between items-end pb-1.5 border-b-2" style={{ borderColor: p.primary }}>
          <div>
            <div className="text-sm font-semibold leading-none" style={titleFontStyle}>Riya Mukherjee</div>
            <div className="text-[6.5px] opacity-70 mt-0.5">Senior Product Designer · Kolkata</div>
          </div>
          <div className="text-[6px] font-semibold uppercase tracking-wider" style={{ color: p.accent }}>CV</div>
        </div>
        <div className="grid grid-cols-12 gap-2.5 flex-1 min-h-0">
          <div className="col-span-7 space-y-1.5">
            <div className="text-[6.5px] font-bold uppercase tracking-wider opacity-60">Experience</div>
            <div className="space-y-0.5">
              <div className="text-[7px] font-semibold">Lead Designer · Northstar</div>
              <div className="h-1 w-full rounded opacity-20" style={{ backgroundColor: p.text }} />
              <div className="h-1 w-4/5 rounded opacity-20" style={{ backgroundColor: p.text }} />
            </div>
            <div className="space-y-0.5 pt-0.5">
              <div className="text-[7px] font-semibold">Product Designer · Studio K</div>
              <div className="h-1 w-11/12 rounded opacity-20" style={{ backgroundColor: p.text }} />
            </div>
          </div>
          <div className="col-span-5 pl-2 border-l space-y-1" style={{ borderColor: 'rgba(128,128,128,0.2)' }}>
            <div className="text-[6.5px] font-bold uppercase tracking-wider opacity-60">Skills</div>
            {['Systems', 'Figma', 'TypeScript', 'WCAG AA'].map((s) => (
              <div key={s} className="text-[6.5px] opacity-80">{s}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (manifest.layout === 'magazine') {
    return (
      <div className={`w-full h-full flex flex-col justify-between p-4 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="flex justify-between text-[8px] pb-1.5 border-b" style={{ borderColor: p.text }}>
          <span className="font-bold">{manifest.name}</span>
          <span className="opacity-60 capitalize">{manifest.style}</span>
        </div>
        <div className="text-base leading-tight my-1" style={titleFontStyle}>
          {manifest.id === 'agency-creative-001' ? 'Brand identity & editorial web systems.' : manifest.name}
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-black/10 text-[7px]">
          <div><span style={{ color: p.accent }}>01</span> Strategy</div>
          <div><span style={{ color: p.accent }}>02</span> Design</div>
          <div><span style={{ color: p.accent }}>03</span> Code</div>
        </div>
      </div>
    );
  }

  if (manifest.layout === 'centered') {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center text-center p-4 gap-2 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
        <div className="text-[8px] font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
          {manifest.id === 'college-fest-001' ? 'NOVA 2027' : manifest.category}
        </div>
        <div className="text-lg font-bold leading-tight max-w-[180px]" style={titleFontStyle}>
          {manifest.name}
        </div>
        <div className="flex gap-1.5 mt-1">
          {['14d', '08h', '32m'].map((t) => (
            <div key={t} className="px-2 py-1 rounded text-[8px] font-mono" style={{ backgroundColor: p.surface, color: p.primary }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Clean structured single-page layout mockup
  return (
    <div className={`w-full h-full flex flex-col p-3.5 gap-2.5 select-none ${className}`} style={{ backgroundColor: p.bg, color: p.text }}>
      <div className="flex justify-between items-center pb-1.5 border-b" style={{ borderColor: 'rgba(128,128,128,0.2)' }}>
        <div className="text-[8px] font-bold truncate">{manifest.name}</div>
        <div className="flex gap-2 opacity-50">
          <span className="h-1 w-4 rounded" style={{ backgroundColor: p.text }} />
          <span className="h-1 w-4 rounded" style={{ backgroundColor: p.text }} />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="h-2.5 w-3/4 rounded-sm" style={{ backgroundColor: p.primary }} />
        <div className="h-1.5 w-1/2 rounded-sm opacity-35" style={{ backgroundColor: p.text }} />
      </div>
      <div className="grid grid-cols-3 gap-1.5 flex-1 min-h-0">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-sm p-2 flex flex-col justify-between border"
            style={{ backgroundColor: p.surface, borderColor: 'rgba(128,128,128,0.16)' }}
          >
            <div className="h-1.5 w-2/5 rounded-sm" style={{ backgroundColor: p.accent }} />
            <div className="space-y-1 opacity-30">
              <div className="h-1 w-full rounded" style={{ backgroundColor: p.text }} />
              <div className="h-1 w-3/4 rounded" style={{ backgroundColor: p.text }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
