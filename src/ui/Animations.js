import gsap from 'gsap';

/**
 * Seamless Page-to-Page Frosted Glass Transition Controller
 */
export function createPageTransitions() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeTween = null;

  const animateIn = (pageEl, { instant = false, direction = 1, onComplete } = {}) => {
    pageEl.classList.remove('hidden');

    if (instant || prefersReducedMotion) {
      gsap.set(pageEl, { opacity: 1, y: 0, clearProps: 'transform,filter' });
      if (onComplete) onComplete();
      return;
    }

    const headlineWords = pageEl.querySelectorAll('[data-reveal-headline] .word-inner');
    const rawCards = Array.from(pageEl.querySelectorAll('article, .glass-panel-interactive, .glass-panel'));
    const cards = rawCards.filter((el) => !rawCards.some((other) => other !== el && other.contains(el)));

    gsap.killTweensOf([pageEl, headlineWords, cards]);

    const enterY = direction >= 0 ? 20 : -20;

    activeTween = gsap.fromTo(
      pageEl,
      { opacity: 0, y: enterY, filter: 'blur(6px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'transform,filter',
        onComplete,
      }
    );

    if (headlineWords.length > 0) {
      gsap.fromTo(
        headlineWords,
        { y: direction >= 0 ? 16 : -16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.035,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }

    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: direction >= 0 ? 16 : -16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }
  };

  const transitionTo = (outgoingEl, incomingEl, { instant = false, direction = 1, onComplete } = {}) => {
    if (!incomingEl) {
      if (onComplete) onComplete();
      return;
    }

    if (activeTween) {
      activeTween.kill();
      activeTween = null;
    }

    document.querySelectorAll('.section-page').forEach((el) => {
      if (el !== outgoingEl && el !== incomingEl) {
        gsap.killTweensOf(el);
        el.classList.add('hidden');
        gsap.set(el, { clearProps: 'opacity,transform,filter' });
      }
    });

    if (!outgoingEl || outgoingEl === incomingEl || instant || prefersReducedMotion) {
      if (outgoingEl && outgoingEl !== incomingEl) {
        outgoingEl.classList.add('hidden');
        gsap.set(outgoingEl, { clearProps: 'opacity,transform,filter' });
      }
      window.scrollTo(0, 0);
      animateIn(incomingEl, { instant, direction, onComplete });
      return;
    }

    gsap.killTweensOf(outgoingEl);
    const exitY = direction >= 0 ? -16 : 16;

    activeTween = gsap.to(outgoingEl, {
      opacity: 0,
      y: exitY,
      filter: 'blur(6px)',
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => {
        outgoingEl.classList.add('hidden');
        gsap.set(outgoingEl, { clearProps: 'opacity,transform,filter' });
        window.scrollTo({ top: 0, behavior: 'auto' });
        animateIn(incomingEl, { instant: false, direction, onComplete });
      },
    });
  };

  return { animateIn, transitionTo };
}
