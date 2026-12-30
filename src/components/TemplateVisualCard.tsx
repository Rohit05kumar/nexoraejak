import React, { useState } from 'react';
import { WebsiteTemplate } from '../types';

interface TemplateVisualCardProps {
  template: WebsiteTemplate;
  className?: string;
}

/**
 * Renders either the template's generated photograph inside a refined browser frame
 * or a distinct, bespoke architectural mini-website mockup tailored to the template's
 * industry and palette. Ensures zero broken images and strong visual differentiation.
 */
export const TemplateVisualCard: React.FC<TemplateVisualCardProps> = ({
  template,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const { bg, surface, accent, ink } = template.themePalette;
  const showImage = Boolean(template.previewImageUrl) && !imgError;

  const isLight = (() => {
    const hex = bg.replace('#', '');
    if (hex.length !== 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 140;
  })();

  const subtleBorder = isLight ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.1)';
  const subtleText = isLight ? 'rgba(0,0,0,0.52)' : 'rgba(255,255,255,0.55)';

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#26262B] bg-[#151518] ${className}`}
    >
      {showImage ? (
        <div className="relative h-full w-full">
          <img
            src={template.previewImageUrl}
            alt={`${template.name} — ${template.subCategory} website template preview`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="font-editorial text-2xl leading-none text-[#F5F0E8] truncate">
                {template.name}
              </p>
              <p className="mt-1 text-[11px] text-white/75 truncate">{template.subCategory}</p>
            </div>
            <span className="text-[10px] tracking-[0.12em] uppercase text-[#E6CFA8] shrink-0">
              Live Demo
            </span>
          </div>
        </div>
      ) : (
        /* Distinct architectural mini-site mockup rendered cleanly via HTML/CSS */
        <div
          className="flex h-full w-full flex-col justify-between p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          style={{ backgroundColor: bg, color: ink }}
        >
          {/* Mini top bar */}
          <div
            className="flex items-center justify-between pb-2.5 text-[9px] tracking-[0.16em] uppercase"
            style={{ borderBottom: `1px solid ${subtleBorder}` }}
          >
            <span className="font-semibold truncate">{template.name}</span>
            <div className="flex items-center gap-2.5 shrink-0" style={{ color: subtleText }}>
              <span>Overview</span>
              <span>Work</span>
              <span
                className="px-2 py-0.5 font-medium normal-case tracking-normal"
                style={{ backgroundColor: accent, color: isLight ? '#FAF9F6' : '#0B0B0D' }}
              >
                Book
              </span>
            </div>
          </div>

          {/* Layout body tailored per category */}
          <div className="flex flex-1 flex-col justify-center gap-3 py-3">
            {template.layoutStyle === 'bakery' || template.layoutStyle === 'beauty' || template.layoutStyle === 'travel' ? (
              <div className="grid grid-cols-12 gap-3 items-stretch h-full">
                <div className="col-span-7 flex flex-col justify-center pr-1">
                  <p className="text-[9px] tracking-[0.18em] uppercase" style={{ color: accent }}>
                    {template.subCategory}
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl leading-[1.08] mt-1 font-medium">
                    {template.layoutStyle === 'bakery'
                      ? 'Baked slow every dawn.'
                      : template.layoutStyle === 'beauty'
                        ? 'Botanical calm, daily.'
                        : 'Journeys paced quietly.'}
                  </p>
                  <div className="mt-2.5 h-px w-10" style={{ backgroundColor: accent }} />
                  <p className="mt-2 text-[10px] leading-relaxed" style={{ color: subtleText }}>
                    {template.layoutStyle === 'bakery'
                      ? 'Heritage sourdough & laminated pastries.'
                      : template.layoutStyle === 'beauty'
                        ? 'Cold-pressed skincare formulations.'
                        : 'Private coastal & alpine itineraries.'}
                  </p>
                </div>
                <div
                  className="col-span-5 rounded-sm flex flex-col justify-end p-2.5"
                  style={{ backgroundColor: surface, border: `1px solid ${subtleBorder}` }}
                >
                  <div
                    className="h-14 w-full rounded-sm mb-2 opacity-85"
                    style={{
                      background: `linear-gradient(135deg, ${accent}55, ${surface})`,
                    }}
                  />
                  <span className="text-[9px] font-mono tabular-nums" style={{ color: subtleText }}>
                    01 / Feature
                  </span>
                </div>
              </div>
            ) : template.layoutStyle === 'electronics' || template.layoutStyle === 'construction' || template.layoutStyle === 'gym' ? (
              <div className="flex flex-col justify-between h-full">
                <div className="mt-1">
                  <p className="text-[9px] tracking-[0.2em] uppercase" style={{ color: accent }}>
                    {template.subCategory}
                  </p>
                  <p className="mt-1.5 text-lg sm:text-xl font-semibold tracking-tight leading-tight">
                    {template.layoutStyle === 'electronics'
                      ? 'Studio Reference Series M2'
                      : template.layoutStyle === 'construction'
                        ? 'Structural Integrity At Scale'
                        : 'Discipline. Strength. Form.'}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[
                    template.layoutStyle === 'electronics' ? '40mm Driver' : template.layoutStyle === 'construction' ? 'Commercial' : 'Strength',
                    template.layoutStyle === 'electronics' ? 'CNC Alloy' : template.layoutStyle === 'construction' ? 'Civil Scope' : 'Mobility',
                    template.layoutStyle === 'electronics' ? 'Balanced' : template.layoutStyle === 'construction' ? 'Turnkey' : 'Recovery',
                  ].map((label) => (
                    <div
                      key={label}
                      className="p-2 text-[9px] font-mono"
                      style={{ backgroundColor: surface, border: `1px solid ${subtleBorder}`, color: ink }}
                    >
                      <div className="h-1 w-4 mb-2" style={{ backgroundColor: accent }} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            ) : template.layoutStyle === 'real-estate' ? (
              <div className="grid grid-cols-12 gap-3 h-full items-center">
                <div className="col-span-6 space-y-2">
                  <p className="text-[9px] uppercase tracking-[0.18em]" style={{ color: accent }}>
                    Private Collection
                  </p>
                  <p className="font-editorial text-2xl leading-tight">Hillside Glass Pavilion</p>
                  <div className="flex gap-3 text-[9px] font-mono tabular-nums pt-1" style={{ color: subtleText }}>
                    <span>4 Bed</span>
                    <span>·</span>
                    <span>4,200 sq ft</span>
                  </div>
                </div>
                <div className="col-span-6 grid grid-rows-2 gap-2 h-full">
                  <div
                    className="rounded-sm"
                    style={{
                      backgroundColor: surface,
                      border: `1px solid ${subtleBorder}`,
                      backgroundImage: `linear-gradient(145deg, ${accent}38, transparent)`,
                    }}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-sm" style={{ backgroundColor: surface, border: `1px solid ${subtleBorder}` }} />
                    <div className="rounded-sm" style={{ backgroundColor: accent, opacity: 0.25 }} />
                  </div>
                </div>
              </div>
            ) : (
              /* Craft burger / Freelancer / Event layouts */
              <div className="flex flex-col justify-between h-full">
                <div className="pt-1">
                  <span className="text-[9px] uppercase tracking-[0.2em]" style={{ color: accent }}>
                    {template.subCategory}
                  </span>
                  <p
                    className={`mt-1 leading-[1.08] ${
                      template.layoutStyle === 'craft-burger'
                        ? 'text-2xl font-bold tracking-tight'
                        : 'font-editorial text-2xl font-medium'
                    }`}
                  >
                    {template.layoutStyle === 'craft-burger'
                      ? 'Seared To Order. Served Hot.'
                      : template.layoutStyle === 'freelancer'
                        ? 'Independent Digital Craft.'
                        : 'Ideas That Shape Space.'}
                  </p>
                </div>
                <div
                  className="mt-3 flex items-center justify-between pt-2.5 text-[9px] font-mono"
                  style={{ borderTop: `1px solid ${subtleBorder}`, color: subtleText }}
                >
                  <span>
                    {template.layoutStyle === 'craft-burger'
                      ? 'Menu · Combos · Pickup'
                      : template.layoutStyle === 'freelancer'
                        ? 'Brand · UI · Web Build'
                        : 'Keynotes · Agenda · Passes'}
                  </span>
                  <span style={{ color: accent }}>Explore →</span>
                </div>
              </div>
            )}
          </div>

          {/* Mini bottom strip */}
          <div
            className="flex items-center justify-between pt-2 text-[9px] font-mono"
            style={{ borderTop: `1px solid ${subtleBorder}`, color: subtleText }}
          >
            <span>{template.categoryGroup} Template</span>
            <span>Interactive Demo</span>
          </div>
        </div>
      )}
    </div>
  );
};
