import React, { useState } from 'react';
import { Expand, ZoomIn, X } from 'lucide-react';
import { MENU_CASE_STUDY } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface MenuCaseStudyProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export const MenuCaseStudy: React.FC<MenuCaseStudyProps> = ({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [zoomActive, setZoomActive] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="menu-colombiano"
      className="py-16 sm:py-24 border-t border-[#1E2022]/12 bg-[#F5F2EB]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial case study specifications */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <div className="space-y-3">
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#F05232]">
                  {MENU_CASE_STUDY.kicker}
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[3rem] leading-tight tracking-tight text-[#1E2022] [text-wrap:balance]">
                  {MENU_CASE_STUDY.title}
                </h2>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#525458]">
                  {MENU_CASE_STUDY.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {idx < MENU_CASE_STUDY.tags.length - 1 && (
                        <span aria-hidden="true" className="text-[#1E2022]/35">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="border-t-2 border-[#1E2022]/25">
                {MENU_CASE_STUDY.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-[#1E2022]/20"
                  >
                    <dt className="sm:col-span-4 text-xs font-bold tracking-[0.08em] uppercase text-[#F05232]">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#2C2E30]">
                      {spec.text}
                    </dd>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#1E2022] hover:bg-[#F05232] text-white text-sm font-semibold rounded-[4px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05232]"
                >
                  <Expand className="w-4 h-4" aria-hidden="true" />
                  <span>Leer carta completa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomActive((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-[4px] border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    zoomActive
                      ? 'bg-[#F05232] text-white border-[#F05232]'
                      : 'bg-transparent text-[#1E2022] border-[#1E2022]/30 hover:border-[#1E2022]'
                  }`}
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  <span>{zoomActive ? 'Restablecer zoom' : 'Zoom de detalle'}</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive 3D-tilt Mockup of La Cazuela Colombiana */}
          <div className="lg:col-span-6 flex justify-center">
            <Reveal delayMs={100} className="w-full max-w-[480px]">
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative [perspective:1100px]"
              >
                <div
                  onClick={onOpenModal}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenModal();
                    }
                  }}
                  aria-label="Abrir visor interactivo de la carta La Cazuela Colombiana"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                  className="relative bg-[#0B0C0E] p-2 sm:p-3 border border-[#1E2022]/25 shadow-[0_24px_48px_-14px_rgba(30,32,34,0.28)] transition-transform duration-200 ease-out cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F05232]"
                >
                  {!imgError ? (
                    <img
                      src={MENU_CASE_STUDY.image}
                      alt="Carta gastronómica La Cazuela Colombiana con Entradas, Platos Fuertes, Bebidas y Postres"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className={`w-full h-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        zoomActive ? 'scale-[1.18]' : 'scale-100 hover:scale-[1.02]'
                      }`}
                    />
                  ) : (
                    <div className="aspect-[3/4] flex flex-col items-center justify-center p-8 text-center text-[#F5F2EB]">
                      <span className="font-display font-bold text-2xl">
                        La Cazuela Colombiana
                      </span>
                      <span className="text-sm text-[#F5F2EB]/70 mt-2">
                        Haz clic para consultar la carta interactiva
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-3 text-xs text-[#525458] text-center">
                  Mueve el cursor para inclinar el mockup · Haz clic para leer cada categoría en detalle
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Interactive Menu Reader Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#121315]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
          onClick={onCloseModal}
        >
          <div
            className="relative w-full max-w-5xl bg-[#1E2022] text-[#F5F2EB] border border-white/15 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/12 bg-[#121315]">
              <div>
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#F05232]">
                  Carta Gastronómica · Diseño Editorial
                </p>
                <h3 id="menu-modal-title" className="font-display text-xl sm:text-2xl font-bold">
                  La Cazuela Colombiana
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Cerrar lector de menú"
                className="w-10 h-10 flex items-center justify-center text-[#F5F2EB]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content: Artwork + Interactive Readable Menu */}
            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[82vh] overflow-y-auto">
              <div className="lg:col-span-5 bg-[#0B0C0E] p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
                <img
                  src={MENU_CASE_STUDY.image}
                  alt="Arte impreso de la carta La Cazuela Colombiana"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[360px] h-auto object-contain shadow-lg"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {MENU_CASE_STUDY.categories.map((cat) => (
                    <div
                      key={cat.title}
                      className="border border-white/12 bg-[#25272A] p-5 space-y-3"
                    >
                      <h4 className="font-display text-base font-bold uppercase tracking-wider text-[#E8C56E] border-b border-[#E8C56E]/30 pb-2">
                        {cat.title}
                      </h4>
                      <ul className="space-y-2.5">
                        {cat.items.map((item) => (
                          <li
                            key={item.name}
                            className="flex items-baseline justify-between gap-3 text-sm"
                          >
                            <span className="text-[#F5F2EB]/90 leading-snug">{item.name}</span>
                            <span className="font-mono text-xs sm:text-sm font-semibold text-[#E8C56E] tabular-nums shrink-0">
                              {item.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#F5F2EB]/65 leading-relaxed border-t border-white/10 pt-4">
                  Pieza editorial optimizada para lectura rápida en mesa: jerarquía clara en cuatro
                  tiempos y precios en pesos colombianos (COP).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
