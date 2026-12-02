/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArtGallerySection } from './components/ArtGallerySection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { HeroSection } from './components/HeroSection';
import { KatsumiCaseStudy } from './components/KatsumiCaseStudy';
import { MenuCaseStudy } from './components/MenuCaseStudy';
import { Navbar, NavSectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectCategory } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('Todos');
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  const scrollToElement = useCallback((elementId: string) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleNavigate = useCallback(
    (sectionId: NavSectionId) => {
      setActiveSection(sectionId);
      scrollToElement(sectionId);
    },
    [scrollToElement]
  );

  const handleSelectServiceCategory = useCallback(
    (category: ProjectCategory, targetId?: string) => {
      setProjectFilter(category);
      setActiveSection('proyectos');
      scrollToElement(targetId ?? 'proyectos');
    },
    [scrollToElement]
  );

  useEffect(() => {
    const sections: { id: string; nav: NavSectionId }[] = [
      { id: 'inicio', nav: 'inicio' },
      { id: 'sobre-mi', nav: 'sobre-mi' },
      { id: 'proyectos', nav: 'proyectos' },
      { id: 'menu-colombiano', nav: 'proyectos' },
      { id: 'katsumi', nav: 'proyectos' },
      { id: 'galeria-arte', nav: 'proyectos' },
      { id: 'contacto', nav: 'contacto' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) {
              setActiveSection(match.nav);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [projectFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuModalOpen) {
        setIsMenuModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuModalOpen]);

  const showMenuStudy = projectFilter === 'Todos' || projectFilter === 'Editorial';
  const showConceptStudies = projectFilter === 'Todos' || projectFilter === 'Arte Conceptual';

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1E2022] flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />

        <AboutSection
          onSelectServiceCategory={handleSelectServiceCategory}
          onNavigate={handleNavigate}
        />

        <ProjectsSection
          activeFilter={projectFilter}
          onChangeFilter={setProjectFilter}
          onJumpToCaseStudy={scrollToElement}
          onOpenMenuModal={() => setIsMenuModalOpen(true)}
        />

        {showMenuStudy && (
          <MenuCaseStudy
            isModalOpen={isMenuModalOpen}
            onOpenModal={() => setIsMenuModalOpen(true)}
            onCloseModal={() => setIsMenuModalOpen(false)}
          />
        )}

        {showConceptStudies && (
          <>
            <KatsumiCaseStudy
              onOpenArtworkLightbox={(id) => setActiveLightboxId(id)}
            />
            <ArtGallerySection
              activeLightboxId={activeLightboxId}
              onOpenLightbox={(id) => setActiveLightboxId(id)}
              onCloseLightbox={() => setActiveLightboxId(null)}
            />
          </>
        )}
      </main>

      <ContactFooterSection />
    </div>
  );
}
