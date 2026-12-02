import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { KATSUMI_CASE_STUDY } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface KatsumiCaseStudyProps {
  onOpenArtworkLightbox: (artworkId: string) => void;
}

export const KatsumiCaseStudy: React.FC<KatsumiCaseStudyProps> = ({
  onOpenArtworkLightbox,
}) => {
  const [activeVariantId, setActiveVariantId] = useState<string>('all');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markError = (key: string) =>
    setImgErrors((prev) => ({
      ...prev,
      [key]: true,
    }));

  const selectedVariant = KATSUMI_CASE_STUDY.variants.find((v) => v.id === activeVariantId);

  return (
    <section id="katsumi" className="border-t border-[#1E2022]/15 bg-[#F5F2EB]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Warm Paper Visual Showcase (Illustrations on the Left, Larger Character Scale) */}
        <div className="lg:col-span-6 lg:order-1 relative bg-[#F5F2EB] px-4 sm:px-8 py-12 lg:py-16 flex flex-col items-center justify-center overflow-hidden min-h-[600px]">
          {/* Halftone splatter background element from PDF */}
          {!imgErrors['halftone'] && (
            <img
              src="/assets/artworks/katsumi-halftone.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => markError('halftone')}
              className="absolute right-0 top-6 w-[320px] sm:w-[420px] opacity-85 pointer-events-none select-none"
            />
          )}

          {activeVariantId === 'all' ? (
            <div className="relative z-10 w-full max-w-[660px] grid grid-cols-2 gap-2 sm:gap-4 items-end">
              <div className="flex justify-center">
                {!imgErrors['casual'] && (
                  <img
                    src="/assets/artworks/katsumi-casual.png"
                    alt="Katsumi vestuario casual"
                    referrerPolicy="no-referrer"
                    onError={() => markError('casual')}
                    className="h-[430px] sm:h-[560px] lg:h-[620px] w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="flex justify-center">
                {!imgErrors['jacket'] && (
                  <img
                    src="/assets/artworks/katsumi-jacket.png"
                    alt="Katsumi vestuario chaqueta táctica"
                    referrerPolicy="no-referrer"
                    onError={() => markError('jacket')}
                    className="h-[430px] sm:h-[560px] lg:h-[620px] w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="relative z-10 w-full flex flex-col items-center justify-center">
              {selectedVariant && !imgErrors[selectedVariant.id] && (
                <img
                  src={selectedVariant.image}
                  alt={`Katsumi — ${selectedVariant.label}`}
                  referrerPolicy="no-referrer"
                  onError={() => markError(selectedVariant.id)}
                  className={`h-[480px] sm:h-[580px] lg:h-[630px] w-auto object-contain transition-all duration-300 ${
                    selectedVariant.id === 'sketch'
                      ? 'shadow-[0_20px_40px_-14px_rgba(30,32,34,0.3)] border border-[#1E2022]/15'
                      : ''
                  }`}
                />
              )}
            </div>
          )}

          <div className="relative z-10 mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenArtworkLightbox('katsumi-traditional')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E2022] hover:bg-[#F05232] text-white text-xs sm:text-sm font-semibold rounded-[4px] transition-colors cursor-pointer"
            >
              <Expand className="w-4 h-4" aria-hidden="true" />
              <span>Abrir lámina en visor</span>
            </button>
          </div>
        </div>

        {/* Right Charcoal Column: Character Dossier with Mont Typography */}
        <div className="lg:col-span-6 lg:order-2 bg-[#1E2022] text-[#F5F2EB] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 flex flex-col justify-between space-y-10">
          <div className="space-y-8">
            <Reveal>
              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#F05232]">
                  {KATSUMI_CASE_STUDY.kicker}
                </p>
                <h2 className="font-mont font-extrabold text-4xl sm:text-5xl text-[#F5F2EB] tracking-tight">
                  {KATSUMI_CASE_STUDY.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#F5F2EB]/65">
                  {KATSUMI_CASE_STUDY.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {idx < KATSUMI_CASE_STUDY.tags.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <dl className="border-t-2 border-[#F5F2EB]/30">
                {KATSUMI_CASE_STUDY.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-[#F5F2EB]/20"
                  >
                    <dt className="sm:col-span-4 text-xs font-bold tracking-[0.08em] uppercase text-[#F05232]">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#F5F2EB]/90">
                      {spec.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Interactive Outfit / Study Selector */}
          <Reveal delayMs={140}>
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F5F2EB]/65">
                Explorar estudio de personaje
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveVariantId('all')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeVariantId === 'all'
                      ? 'bg-[#F05232] text-white border-[#F05232]'
                      : 'border-white/20 text-[#F5F2EB]/85 hover:border-white/50'
                  }`}
                >
                  Vista dual
                </button>
                {KATSUMI_CASE_STUDY.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setActiveVariantId(variant.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeVariantId === variant.id
                        ? 'bg-[#F05232] text-white border-[#F05232]'
                        : 'border-white/20 text-[#F5F2EB]/85 hover:border-white/50'
                    }`}
                  >
                    {variant.label}
                  </button>
                ))}
              </div>
              {selectedVariant && (
                <p className="text-xs sm:text-sm text-[#F5F2EB]/80 leading-relaxed">
                  {selectedVariant.note}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
