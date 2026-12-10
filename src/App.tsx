import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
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
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<ViewId>('overview');
  const [wipeKey, setWipeKey] = useState(1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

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

  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((targetView: ViewId) => {
    const targetEl = document.getElementById(targetView);
    if (!targetEl) return;

    setActiveSection(targetView);
    setWipeKey((k) => k + 1);

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    const executeScroll = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset: -64,
          duration: 0.95,
        });
      } else {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      executeScroll();
    } else {
      // Sync Lenis scroll jump with peak of the 0.55s 2D emerald shutter sweep
      scrollTimerRef.current = window.setTimeout(executeScroll, 190);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-0 min-h-screen text-[#F4F4F5]">
        {/* Interactive Canvas Magnetic Dot-Matrix & Click Ripple Field */}
        <AmbientField />

        <Navbar activeView={activeSection} onNavigate={handleNavigate} />

        <PageTransition wipeKey={wipeKey}>
          <main>
            <SectionTransition isHero>
              <Hero onNavigate={handleNavigate} />
            </SectionTransition>

            <SectionTransition>
              <TechStackBento />
            </SectionTransition>

            <SectionTransition>
              <ProjectsShowcase />
            </SectionTransition>

            <SectionTransition>
              <TimelineSection />
            </SectionTransition>

            <SectionTransition>
              <ContactSection />
            </SectionTransition>
          </main>

          <Footer onNavigate={handleNavigate} />
        </PageTransition>
      </div>
    </MotionConfig>
  );
}
