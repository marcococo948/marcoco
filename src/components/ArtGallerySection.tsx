import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Contrast,
  Expand,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  X,
  ZoomIn,
} from 'lucide-react';
import { ArtworkPlate, GALLERY_PLATES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ArtGallerySectionProps {
  activeLightboxId: string | null;
  onOpenLightbox: (id: string) => void;
  onCloseLightbox: () => void;
}

export const ArtGallerySection: React.FC<ArtGallerySectionProps> = ({
  activeLightboxId,
  onOpenLightbox,
  onCloseLightbox,
}) => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [lightboxTab, setLightboxTab] = useState<'artwork' | 'dossier'>('artwork');
  const [inkFilter, setInkFilter] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [showAssetGuide, setShowAssetGuide] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activePlateIndex = GALLERY_PLATES.findIndex((p) => p.id === activeLightboxId);
  const activePlate: ArtworkPlate | null =
    activePlateIndex >= 0 ? GALLERY_PLATES[activePlateIndex] : null;
  const spotlightPlate = GALLERY_PLATES[spotlightIndex];

  useEffect(() => {
    if (!activePlate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseLightbox();
      } else if (e.key === 'ArrowRight') {
        const next = GALLERY_PLATES[(activePlateIndex + 1) % GALLERY_PLATES.length];
        onOpenLightbox(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          GALLERY_PLATES[
            (activePlateIndex - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
          ];
        onOpenLightbox(prev.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePlate, activePlateIndex, onCloseLightbox, onOpenLightbox]);

  const handleOpenPlate = (id: string) => {
    setLightboxTab('artwork');
    setInkFilter(false);
    setZoomed(false);
    onOpenLightbox(id);
  };

  const markError = (id: string) =>
    setImgErrors((prev) => ({
      ...prev,
      [id]: true,
    }));

  return (
    <section
      id="galeria-arte"
      className="py-16 sm:py-24 border-t border-[#1E2022]/15 bg-[#F5F2EB]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Section Header + Page 6 Three-Panel Gallery Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <Reveal>
              <div className="space-y-1.5">
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#F05232]">
                  Arte Conceptual &amp; Fanart
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#1E2022] [text-wrap:balance]">
                  Exploración Visual &amp; Láminas
                </h2>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <button
                type="button"
                onClick={() => setShowAssetGuide((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#525458] hover:text-[#1E2022] border border-[#1E2022]/20 hover:border-[#1E2022] px-3.5 py-2 rounded-[4px] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showAssetGuide ? 'Ocultar guía de archivos' : 'Guía de piezas HD'}</span>
              </button>
            </Reveal>
          </div>

          {showAssetGuide && (
            <div className="border border-[#1E2022]/20 bg-white/70 p-5 text-xs sm:text-sm text-[#2C2E30] space-y-2">
              <p className="font-semibold text-[#1E2022]">
                Rutas preparadas para ampliar o reemplazar ilustraciones en alta resolución:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono text-xs text-[#4A4D52]">
                <li>• Hero Mascota: /public/assets/artworks/mascot-dark.png</li>
                <li>• Menú Colombiano: /public/assets/artworks/menu-colombiano.png</li>
                <li>• Katsumi Trajes: /public/assets/artworks/katsumi-casual.png &amp; jacket</li>
                <li>• Láminas Galería: /public/assets/artworks/anne-concept.png, katsumi-sketch.jpg, fanart-kaiju.png</li>
              </ul>
            </div>
          )}

          {/* 3-Card Row matching Wireframe Page 6 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {GALLERY_PLATES.map((plate, idx) => {
              const isCoral = plate.accentStyle === 'coral';
              const frameBg = isCoral ? 'bg-[#F05232]' : 'bg-[#1E2022]';
              const captionColor = isCoral ? 'text-[#1E2022]' : 'text-[#F5F2EB]/75';

              return (
                <Reveal key={plate.id} delayMs={idx * 70}>
                  <article
                    className={`group ${frameBg} p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_36px_-14px_rgba(30,32,34,0.28)]`}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenPlate(plate.id)}
                      aria-label={`Abrir ${plate.title} en el visor de láminas`}
                      className="relative w-full aspect-[4/4.3] bg-white overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {!imgErrors[plate.id] ? (
                        <img
                          src={plate.image}
                          alt={`${plate.title} — ${plate.subtitle}`}
                          referrerPolicy="no-referrer"
                          onError={() => markError(plate.id)}
                          className="w-full h-full object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 text-center text-sm text-[#1E2022]">
                          {plate.title}
                        </div>
                      )}

                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1E2022]/90 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Expand className="w-3 h-3" aria-hidden="true" />
                        <span>Ver lámina</span>
                      </span>
                    </button>

                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`text-xs font-medium truncate ${captionColor}`}>
                          {plate.subtitle}
                        </p>
                        <h3
                          className={`font-display text-base font-bold truncate ${
                            isCoral ? 'text-[#1E2022]' : 'text-white'
                          }`}
                        >
                          {plate.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        className={`text-xs font-semibold px-2.5 py-1 border rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          spotlightIndex === idx
                            ? isCoral
                              ? 'bg-[#1E2022] text-white border-[#1E2022]'
                              : 'bg-[#F05232] text-white border-[#F05232]'
                            : isCoral
                              ? 'border-[#1E2022]/40 text-[#1E2022] hover:bg-[#1E2022] hover:text-white'
                              : 'border-white/25 text-white/85 hover:border-white'
                        }`}
                      >
                        Destacar
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Editorial Spotlight Viewer inspired by Wireframe Pages 7, 8 & 9 */}
        <Reveal delayMs={100}>
          <div className="border-t border-[#1E2022]/15 pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap items-center gap-2">
                {GALLERY_PLATES.map((plate, idx) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setSpotlightIndex(idx)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      spotlightIndex === idx
                        ? 'bg-[#1E2022] text-white border-[#1E2022]'
                        : 'border-[#1E2022]/25 text-[#525458] hover:text-[#1E2022] hover:border-[#1E2022]'
                    }`}
                  >
                    0{idx + 1} · {plate.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Geometric Offset Framed Artwork (Pages 7-9 aesthetic) */}
              <div className="lg:col-span-7 flex justify-center py-4">
                <div className="relative w-full max-w-[520px] px-4 sm:px-8">
                  {/* Coral architectural offset block */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-4 left-0 w-3/5 h-3/5 bg-[#F05232] transition-all duration-500"
                  />
                  {/* Charcoal architectural offset block */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 right-0 w-3/5 h-3/5 bg-[#1E2022] transition-all duration-500"
                  />

                  <button
                    type="button"
                    onClick={() => handleOpenPlate(spotlightPlate.id)}
                    aria-label={`Ampliar ${spotlightPlate.title}`}
                    className="relative z-10 w-full bg-white border border-[#1E2022]/15 shadow-xl overflow-hidden cursor-pointer group block"
                  >
                    <img
                      src={spotlightPlate.image}
                      alt={spotlightPlate.title}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[470px] object-contain mx-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
              </div>

              {/* Architectural Typography & Story Sheet */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F05232]">
                    {spotlightPlate.category} · {spotlightPlate.year}
                  </p>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#4A4D52] leading-tight [text-wrap:balance]">
                    {spotlightPlate.subtitle}
                  </h3>
                  <p className="font-display font-bold text-xl text-[#1E2022]">
                    {spotlightPlate.title}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#2C2E30] leading-relaxed">
                  {spotlightPlate.description}
                </p>

                <div className="border-t border-[#1E2022]/15 pt-4 space-y-2 text-sm text-[#4A4D52]">
                  <p>
                    <span className="font-semibold text-[#1E2022]">Técnica:</span>{' '}
                    {spotlightPlate.medium}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1E2022]">Nota de proceso:</span>{' '}
                    {spotlightPlate.storyNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Lightbox / Visor de Láminas */}
      {activePlate && (
        <div
          className="fixed inset-0 z-50 bg-[#121315]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={onCloseLightbox}
        >
          <div
            className="relative w-full max-w-6xl bg-[#1E2022] text-[#F5F2EB] border border-white/15 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#121315] border-b border-white/12">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F05232]">
                  {activePlate.subtitle}
                </p>
                <h3 id="lightbox-title" className="font-display text-lg sm:text-xl font-bold truncate">
                  {activePlate.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Switch between Artwork View & Narrative Dossier */}
                <div className="inline-flex bg-[#25272A] p-1 rounded-[3px] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setLightboxTab('artwork')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                      lightboxTab === 'artwork'
                        ? 'bg-[#F05232] text-white'
                        : 'text-[#F5F2EB]/75 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Lámina</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxTab('dossier')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                      lightboxTab === 'dossier'
                        ? 'bg-[#F05232] text-white'
                        : 'text-[#F5F2EB]/75 hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ficha narrativa</span>
                  </button>
                </div>

                {lightboxTab === 'artwork' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setInkFilter((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-[3px] cursor-pointer transition-colors ${
                        inkFilter
                          ? 'bg-white text-[#1E2022] border-white'
                          : 'border-white/20 text-[#F5F2EB]/85 hover:border-white/50'
                      }`}
                    >
                      <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{inkFilter ? 'Color original' : 'Resaltar trazo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setZoomed((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-[3px] cursor-pointer transition-colors ${
                        zoomed
                          ? 'bg-[#F05232] text-white border-[#F05232]'
                          : 'border-white/20 text-[#F5F2EB]/85 hover:border-white/50'
                      }`}
                    >
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{zoomed ? '100%' : 'Zoom'}</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onCloseLightbox}
                  aria-label="Cerrar visor"
                  className="w-9 h-9 flex items-center justify-center text-[#F5F2EB]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex items-center justify-center bg-[#181A1C]">
              {lightboxTab === 'artwork' ? (
                <div className="w-full flex items-center justify-center overflow-auto">
                  <img
                    src={activePlate.image}
                    alt={activePlate.title}
                    referrerPolicy="no-referrer"
                    style={{
                      filter: inkFilter ? 'grayscale(100%) contrast(165%) brightness(105%)' : 'none',
                    }}
                    className={`bg-white p-2 shadow-2xl transition-all duration-300 ${
                      zoomed ? 'max-h-none w-auto scale-110 sm:scale-125' : 'max-h-[66vh] w-auto object-contain'
                    }`}
                  />
                </div>
              ) : (
                <div className="w-full max-w-3xl space-y-6 py-2">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                    <div className="sm:col-span-5 bg-white p-2">
                      <img
                        src={activePlate.image}
                        alt={activePlate.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                    <dl className="sm:col-span-7 space-y-4 border-t border-white/15 pt-4 sm:border-t-0 sm:pt-0">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#F05232]">
                          Técnica y formato
                        </dt>
                        <dd className="text-sm text-[#F5F2EB]/90 mt-1">{activePlate.medium}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#F05232]">
                          Descripción
                        </dt>
                        <dd className="text-sm text-[#F5F2EB]/90 mt-1">{activePlate.description}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#F05232]">
                          Desafío
                        </dt>
                        <dd className="text-sm text-[#F5F2EB]/90 mt-1">{activePlate.challenge}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#F05232]">
                          Solución
                        </dt>
                        <dd className="text-sm text-[#F5F2EB]/90 mt-1">{activePlate.solution}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#F05232]">
                          Rol desempeñado
                        </dt>
                        <dd className="text-sm text-[#F5F2EB]/90 mt-1">{activePlate.role}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#121315] border-t border-white/12 text-xs text-[#F5F2EB]/70">
              <button
                type="button"
                onClick={() => {
                  const prev =
                    GALLERY_PLATES[
                      (activePlateIndex - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
                    ];
                  handleOpenPlate(prev.id);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-white hover:text-[#F05232] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <span className="tabular-nums">
                Lámina {activePlateIndex + 1} de {GALLERY_PLATES.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  const next = GALLERY_PLATES[(activePlateIndex + 1) % GALLERY_PLATES.length];
                  handleOpenPlate(next.id);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-white hover:text-[#F05232] transition-colors cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
