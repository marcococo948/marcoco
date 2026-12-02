import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  ProjectCategory,
  SERVICES_LIST,
  TARGET_AUDIENCES,
} from '../data/portfolioData';
import { NavSectionId } from './Navbar';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onSelectServiceCategory: (category: ProjectCategory, targetId?: string) => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onSelectServiceCategory,
  onNavigate,
}) => {
  const [selectedAudience, setSelectedAudience] = useState<string>(TARGET_AUDIENCES[0].label);

  const activeAudienceData =
    TARGET_AUDIENCES.find((a) => a.label === selectedAudience) ?? TARGET_AUDIENCES[0];

  return (
    <section
      id="sobre-mi"
      className="py-16 sm:py-24 border-t border-[#1E2022]/12 bg-[#F5F2EB]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Perfil, Bio & Público Objetivo */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <Reveal>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F05232]">
                  Perfil
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight text-[#1E2022] mt-1 [text-wrap:balance]">
                  ¿Quién soy?
                </h2>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="bg-[#1E2022] text-[#F5F2EB] p-7 sm:p-8 space-y-4">
                  <p className="text-base sm:text-[17px] leading-relaxed font-normal">
                    Soy{' '}
                    <span className="font-semibold text-[#F05232]">
                      {PORTFOLIO_PROFILE.author}
                    </span>
                    , diseñador gráfico y artista. Creo soluciones visuales que combinan estética,
                    funcionalidad y comunicación, desarrollando identidades visuales, piezas
                    publicitarias y contenido digital.
                  </p>
                  <p className="text-base sm:text-[17px] leading-relaxed text-[#F5F2EB]/90">
                    Como artista conceptual transformo ideas y emociones en propuestas visuales
                    originales e innovadoras.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Trabajo para */}
            <Reveal delayMs={140}>
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#F05232]">
                    Trabajo para
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E2022] hover:text-[#F05232] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Hablemos</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5" role="group" aria-label="Trabajo para">
                  {TARGET_AUDIENCES.map((aud) => {
                    const isSelected = aud.label === selectedAudience;
                    return (
                      <button
                        key={aud.label}
                        type="button"
                        onClick={() => setSelectedAudience(aud.label)}
                        onMouseEnter={() => setSelectedAudience(aud.label)}
                        className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05232] ${
                          isSelected
                            ? 'bg-[#1E2022] text-[#F5F2EB] border-[#1E2022]'
                            : 'bg-transparent text-[#33363A] border-[#1E2022]/30 hover:border-[#F05232] hover:text-[#1E2022]'
                        }`}
                      >
                        {aud.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-sm text-[#4A4D52] min-h-[2.5rem] leading-relaxed transition-opacity duration-200">
                  <span className="font-semibold text-[#1E2022]">{activeAudienceData.label}:</span>{' '}
                  {activeAudienceData.focus}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: Servicios architectural frame */}
          <div className="lg:col-span-7 flex">
            <Reveal delayMs={100} className="w-full flex">
              <div className="w-full border border-[#1E2022] p-6 sm:p-10 flex flex-col justify-between bg-[#F5F2EB]">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F05232] mb-6">
                  Servicios
                </p>

                <div className="grid grid-cols-1 gap-6 flex-1">
                  {SERVICES_LIST.map((service) => (
                    <button
                      key={service.number}
                      type="button"
                      onClick={() =>
                        onSelectServiceCategory(service.filterTarget, service.sectionTarget)
                      }
                      className="group text-left border border-[#F05232]/75 hover:border-[#F05232] bg-[#F5F2EB] hover:bg-white/60 p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(240,82,50,0.9)] cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2022]"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#F05232] tabular-nums">
                            {service.number}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#525458] group-hover:text-[#F05232] transition-colors whitespace-nowrap shrink-0">
                            <span>Ver proyectos</span>
                            <ArrowUpRight
                              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E2022]">
                          {service.title}
                        </h3>

                        <p className="text-base sm:text-lg text-[#525458] leading-relaxed max-w-[44ch]">
                          {service.description}
                        </p>
                      </div>

                      {/* Subtle structural editorial bars faithful to wireframe */}
                      <div className="space-y-2 pt-2" aria-hidden="true">
                        <div className="h-1.5 w-full bg-[#1E2022]/15 group-hover:bg-[#F05232]/40 transition-colors duration-300" />
                        <div className="h-1.5 w-2/5 bg-[#1E2022]/15 group-hover:w-3/5 group-hover:bg-[#F05232]/70 transition-all duration-300" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
