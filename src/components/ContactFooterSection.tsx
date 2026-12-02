import React, { useState } from 'react';
import { ArrowUp, Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const ContactFooterSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [mascotError, setMascotError] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2200);
    } catch {
      // Fallback copy if clipboard permissions are restricted
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedField(field);
        setTimeout(() => {
          setCopiedField((curr) => (curr === field ? null : curr));
        }, 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: relX * 16, y: relY * 12 });
  };

  return (
    <footer
      id="contacto"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="bg-[#1E2022] text-[#F5F2EB] pt-16 sm:pt-24 pb-10 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: CONTACTO / Hablemos (Page 10) */}
          <div className="lg:col-span-7 space-y-10">
            <Reveal>
              <div className="space-y-3">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#F05232]">
                  Contacto
                </p>
                <h2 className="font-mont font-extrabold text-5xl sm:text-6xl lg:text-[4.25rem] text-[#F5F2EB] tracking-tight inline-block border-b-[4px] border-[#F5F2EB] pb-2">
                  Hablemos
                </h2>
                <div className="w-24 h-1.5 bg-[#F05232] mt-4" aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <div className="space-y-8 max-w-xl">
                {/* Email */}
                <div className="group pb-5 border-b border-white/15 hover:border-[#F05232]/70 transition-colors">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F05232] mb-2">
                    Correo
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="text-lg sm:text-2xl font-medium text-[#F5F2EB] hover:text-[#F05232] transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F05232]"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-white/20 hover:border-[#F05232] hover:bg-[#F05232] text-white rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiar correo</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}`}
                        aria-label="Enviar correo electrónico"
                        className="inline-flex items-center justify-center w-8 h-8 border border-white/20 hover:border-[#F05232] hover:text-[#F05232] text-white/85 rounded-[3px] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="group pb-5 border-b border-white/15 hover:border-[#F05232]/70 transition-colors">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F05232] mb-2">
                    Teléfono
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.phoneHref}`}
                      className="text-xl sm:text-2xl font-medium text-[#F5F2EB] hover:text-[#F05232] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F05232]"
                    >
                      {PORTFOLIO_PROFILE.phoneDisplay}
                    </a>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(PORTFOLIO_PROFILE.phoneDisplay, 'phone')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-white/20 hover:border-[#F05232] hover:bg-[#F05232] text-white rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`tel:${PORTFOLIO_PROFILE.phoneHref}`}
                        aria-label="Llamar por teléfono"
                        className="inline-flex items-center justify-center w-8 h-8 border border-white/20 hover:border-[#F05232] hover:text-[#F05232] text-white/85 rounded-[3px] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <a
                        href={PORTFOLIO_PROFILE.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F05232] hover:bg-[#D94224] text-white rounded-[3px] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Year */}
                <div className="pb-5 border-b border-white/15">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F05232] mb-1.5">
                    Año
                  </p>
                  <p className="text-xl sm:text-2xl font-medium text-[#F5F2EB] tabular-nums">
                    {PORTFOLIO_PROFILE.year}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Dark-mode white-ink Mascot */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <Reveal delayMs={120}>
              <div
                className="relative w-full max-w-[340px] sm:max-w-[400px] flex items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${pointerOffset.x}px, ${pointerOffset.y}px, 0)`,
                }}
              >
                <div className="animate-mascot-float w-full flex items-center justify-center">
                  {!mascotError ? (
                    <img
                      src="/assets/artworks/mascot-light.png"
                      alt="Mascota TYOOR en trazo blanco sobre fondo oscuro"
                      referrerPolicy="no-referrer"
                      onError={() => setMascotError(true)}
                      className="w-full h-auto max-h-[500px] object-contain select-none drop-shadow-[0_0_26px_rgba(245,242,235,0.08)]"
                    />
                  ) : (
                    <div className="w-72 h-96 border border-white/20 flex flex-col items-center justify-center p-6 text-center">
                      <span className="font-display font-bold text-xl">TYOOR</span>
                      <span className="text-xs text-white/60 mt-1">Portafolio 2026</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Quiet Copyright & Back-to-top Footer Line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F2EB]/60">
          <p>
            © {PORTFOLIO_PROFILE.year} {PORTFOLIO_PROFILE.brand} · {PORTFOLIO_PROFILE.author} —
            Diseño Gráfico, Editorial &amp; Arte Conceptual
          </p>

          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-[#F5F2EB]/80 hover:text-[#F05232] transition-colors font-medium"
          >
            <span>Volver al inicio</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
