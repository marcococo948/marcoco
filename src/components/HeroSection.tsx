import React, { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { NavSectionId } from './Navbar';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [mascotError, setMascotError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: relX * 18, y: relY * 14 });
  };

  const handleMouseLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-4rem)] flex items-center py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <Reveal>
                <p className="text-sm sm:text-base font-medium tracking-normal text-[#1E2022]">
                  <span className="font-bold text-[#F05232]">{PORTFOLIO_PROFILE.kickerLead}</span>
                  <span className="mx-2 text-[#1E2022]/40">/</span>
                  <span>{PORTFOLIO_PROFILE.kickerSub}</span>
                </p>
              </Reveal>

              <Reveal delayMs={80}>
                <h1 className="font-display font-extrabold text-[clamp(2.65rem,5.4vw,4.5rem)] leading-[1.03] tracking-tight text-[#1E2022] [text-wrap:balance]">
                  Diseñador
                  <br />
                  Gráfico <span className="text-[#F05232]">&amp;</span> Artista
                </h1>
              </Reveal>

              <Reveal delayMs={140}>
                <div className="w-16 h-[4px] bg-[#1E2022]" aria-hidden="true" />
              </Reveal>

              <Reveal delayMs={200}>
                <p className="max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#2C2E30]">
                  {PORTFOLIO_PROFILE.heroDescription}
                </p>
              </Reveal>

              <Reveal delayMs={260}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('proyectos')}
                    className="group inline-flex items-center gap-4 px-6 py-3.5 bg-[#F05232] hover:bg-[#D94224] text-white font-semibold text-sm sm:text-base rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2022]"
                  >
                    <span>Explorar proyectos</span>
                    <svg
                      width="36"
                      height="14"
                      viewBox="0 0 36 14"
                      fill="none"
                      aria-hidden="true"
                      className="text-white/95"
                    >
                      <path
                        d="M1 8.5C9.5 13 24 12.5 33.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        className="animate-cta-arrow"
                      />
                      <path
                        d="M28.5 2.8L34 3.2L32.8 8.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="group inline-flex items-center gap-4 px-6 py-3.5 bg-[#1E2022] hover:bg-[#313438] text-white font-semibold text-sm sm:text-base rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05232]"
                  >
                    <span>Contacto</span>
                    <svg
                      width="36"
                      height="14"
                      viewBox="0 0 36 14"
                      fill="none"
                      aria-hidden="true"
                      className="text-white/90"
                    >
                      <path
                        d="M1 8.5C9.5 13 24 12.5 33.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        className="animate-cta-arrow"
                      />
                      <path
                        d="M28.5 2.8L34 3.2L32.8 8.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </Reveal>
            </div>

            <Reveal delayMs={320}>
              <div className="pt-4 lg:pt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#525458]">
                {PORTFOLIO_PROFILE.specialties.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < PORTFOLIO_PROFILE.specialties.length - 1 && (
                      <span aria-hidden="true" className="text-[#1E2022]/35">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: Mascot illustration with organic float, ink reveal, and mouse parallax */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[440px] flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointerOffset.x}px, ${pointerOffset.y}px, 0)`,
              }}
            >
              <div className="animate-mascot-float w-full flex items-center justify-center">
                {!mascotError ? (
                  <img
                    src="/assets/artworks/mascot-dark.png"
                    alt="Ilustración de mascota TYOOR: ave con gorro tejido y bufanda en trazo de tinta negra"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotError(true)}
                    className="w-full h-auto max-h-[540px] object-contain animate-ink-reveal select-none drop-shadow-[0_14px_24px_rgba(30,32,34,0.06)]"
                  />
                ) : (
                  <div className="w-72 h-96 border border-[#1E2022]/20 flex flex-col items-center justify-center p-6 text-center bg-[#EBE7DD]">
                    <span className="font-display font-bold text-xl text-[#1E2022]">TYOOR</span>
                    <span className="text-xs text-[#525458] mt-1">Ilustración Mascota (2026)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
