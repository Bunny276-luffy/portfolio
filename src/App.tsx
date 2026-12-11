import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO, type ViewId } from './data/portfolio';
import { AmbientField, PageTransition, SectionTransition } from './components/motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechStackBento } from './components/TechStackBento';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<ViewId>('overview');
  const [wipeKey, setWipeKey] = useState(0);

  // Automatically highlight the active section in Navbar via IntersectionObserver
  useEffect(() => {
    const sectionIds = PORTFOLIO.navLinks.map((link) => link.id);
    const ratios = new Map<ViewId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id as ViewId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId: ViewId | null = null;
        let bestScore = 0;
        for (const id of sectionIds) {
          const score = ratios.get(id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((targetView: ViewId) => {
    const targetEl = document.getElementById(targetView);
    if (!targetEl) return;

    setActiveSection(targetView);
    setWipeKey((k) => k + 1);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 64);
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-0 min-h-screen overflow-x-hidden text-[#F4F4F5]">
        {/* Monochrome Silver-White Dot-Matrix Field */}
        <AmbientField />

        <Navbar activeView={activeSection} onNavigate={handleNavigate} />

        <PageTransition wipeKey={wipeKey}>
          <main className="overflow-x-hidden">
            <SectionTransition isHero>
              <Hero onNavigate={handleNavigate} />
            </SectionTransition>

            <SectionTransition direction="left">
              <TechStackBento />
            </SectionTransition>

            <SectionTransition direction="right">
              <ProjectsShowcase />
            </SectionTransition>

            <SectionTransition direction="left">
              <TimelineSection />
            </SectionTransition>

            <SectionTransition direction="right">
              <ContactSection />
            </SectionTransition>
          </main>

          <Footer onNavigate={handleNavigate} />
        </PageTransition>
      </div>
    </MotionConfig>
  );
}
