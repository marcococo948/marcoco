import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCategory } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  activeFilter: ProjectCategory;
  onChangeFilter: (cat: ProjectCategory) => void;
  onJumpToCaseStudy: (sectionId: string) => void;
  onOpenMenuModal: () => void;
}

const FILTER_TABS: ProjectCategory[] = ['Todos', 'Editorial', 'Arte Conceptual'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeFilter,
  onChangeFilter,
  onJumpToCaseStudy,
  onOpenMenuModal,
}) => {
  const [menuCardError, setMenuCardError] = useState(false);
  const [katsumiCardError, setKatsumiCardError] = useState(false);

  const showEditorial = activeFilter === 'Todos' || activeFilter === 'Editorial';
  const showConceptArt = activeFilter === 'Todos' || activeFilter === 'Arte Conceptual';

  return (
    <section
      id="proyectos"
      className="py-16 sm:py-24 border-t border-[#1E2022]/12 bg-[#F5F2EB]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Header & Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-[0.08em] text-[#F05232]">
                02. Archivo seleccionado
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight text-[#1E2022] [text-wrap:balance]">
                Proyectos &amp; Exploración
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div
              role="tablist"
              aria-label="Filtrar proyectos por categoría"
              className="inline-flex items-center gap-1.5 p-2 bg-[#1E2022] border border-[#1E2022] rounded-[4px] self-start md:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => onChangeFilter(tab)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-[2px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active
                        ? 'bg-[#F05232] text-white'
                        : 'text-[#F5F2EB]/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-8 items-stretch transition-all duration-300 ${
            showEditorial && showConceptArt ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
          }`}
        >
          {/* Card 1: La Cazuela Colombiana (Editorial) */}
          {showEditorial && (
            <Reveal delayMs={60} className="h-full">
              <article className="group h-full lg:h-[420px] border border-[#1E2022] bg-[#1E2022] text-[#F5F2EB] flex flex-col justify-between overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                {/* Preview area */}
                <button
                  type="button"
                  onClick={onOpenMenuModal}
                  aria-label="Abrir vista ampliada del Menú Colombiano"
                  className="relative w-full flex-1 min-h-[260px] bg-[#0B0C0E] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F05232]"
                >
                  {!menuCardError ? (
                    <img
                      src="/assets/artworks/menu-colombiano.png"
                      alt="Carta gastronómica La Cazuela Colombiana"
                      referrerPolicy="no-referrer"
                      onError={() => setMenuCardError(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#121315]">
                      <span className="font-display font-bold text-xl text-[#F5F2EB]">
                        La Cazuela Colombiana
                      </span>
                      <span className="text-xs text-[#F5F2EB]/60 mt-1">Carta gastronómica</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E2022]/85 via-transparent to-transparent pointer-events-none" />
                </button>

                {/* Bottom info bar matching Page 3 */}
                <div className="p-6 sm:p-7 bg-[#2A2C2E] flex items-center justify-between gap-4 border-t border-white/10 shrink-0">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#F05232] font-semibold">
                      <span>Editorial</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-white/80 tabular-nums">2025</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F05232] truncate">
                      Menú Colombiano
                    </h3>
                    <p className="text-sm text-[#F5F2EB]/90 truncate">
                      La Cazuela Colombiana — Carta gastronómica
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToCaseStudy('menu-colombiano')}
                    aria-label="Ir al caso de estudio Menú Colombiano"
                    className="w-12 h-12 bg-[#0B0C0E] hover:bg-[#F05232] text-white flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ArrowUpRight
                      className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          )}

          {/* Card 2: Katsumi (Arte Conceptual) */}
          {showConceptArt && (
            <Reveal delayMs={120} className="h-full">
              <article className="group h-full lg:h-[420px] border border-[#1E2022] bg-[#0B0C0E] text-[#F5F2EB] grid grid-cols-1 sm:grid-cols-12 items-stretch overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                {/* Character preview */}
                <button
                  type="button"
                  onClick={() => onJumpToCaseStudy('katsumi')}
                  aria-label="Explorar caso de estudio Katsumi"
                  className="sm:col-span-6 relative h-full min-h-[280px] bg-[#0B0C0E] flex items-end justify-center pt-6 px-4 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F05232]"
                >
                  {!katsumiCardError ? (
                    <img
                      src="/assets/artworks/katsumi-casual.png"
                      alt="Katsumi — Diseño de personaje"
                      referrerPolicy="no-referrer"
                      onError={() => setKatsumiCardError(true)}
                      className="h-[320px] sm:h-[365px] w-auto object-contain object-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="h-[320px] flex items-center justify-center text-sm text-[#F5F2EB]/70">
                      Katsumi
                    </div>
                  )}
                </button>

                {/* Right charcoal panel matching Page 3 */}
                <div className="sm:col-span-6 h-full bg-[#2A2C2E] p-6 sm:p-7 flex flex-col justify-between gap-6 border-t sm:border-t-0 sm:border-l border-white/10">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#F05232]">Arte Conceptual</p>
                      <p className="text-xs text-white/75 tabular-nums">2025</p>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F05232]">
                        Katsumi
                      </h3>
                      <p className="text-sm leading-relaxed text-[#F5F2EB]/90">
                        Diseño de personaje y universo posapocalíptico.
                      </p>
                      <button
                        type="button"
                        onClick={() => onJumpToCaseStudy('galeria-arte')}
                        className="text-xs font-medium text-[#F5F2EB]/75 hover:text-[#F05232] transition-colors underline underline-offset-4 cursor-pointer"
                      >
                        (&amp; Otras obras)
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToCaseStudy('katsumi')}
                    aria-label="Ir al caso de estudio Katsumi"
                    className="w-full h-14 bg-[#0B0C0E] hover:bg-[#F05232] text-white flex items-center justify-center gap-2 font-semibold text-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Explorar ficha</span>
                    <ArrowUpRight
                      className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};
