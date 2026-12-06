import { Navigation } from './ui/Navigation.js';
import { renderSections } from './ui/Sections.js';
import { createPageTransitions } from './ui/Animations.js';
import './index.css';

const VALID_PAGES = ['intro', 'education', 'experience', 'work', 'contact'];
const TRANSITION_COOLDOWN_MS = 720;

function resolvePageFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'intro';
}

document.addEventListener('DOMContentLoaded', () => {
  const sectionsContainer = document.getElementById('sections-container');
  const transitions = createPageTransitions();

  let activePage = resolvePageFromHash();
  let nav = null;
  let isTransitioning = false;
  let lastTransitionAt = 0;

  const switchToPage = (nextPage, { updateHash = true, instant = false } = {}) => {
    if (!VALID_PAGES.includes(nextPage)) return;
    if (nextPage === activePage && !instant) return;

    const prevIndex = VALID_PAGES.indexOf(activePage);
    const nextIndex = VALID_PAGES.indexOf(nextPage);
    const direction = nextIndex >= prevIndex ? 1 : -1;

    const outgoingEl = document.getElementById(`page-${activePage}`);
    const incomingEl = document.getElementById(`page-${nextPage}`);
    if (!incomingEl) return;

    activePage = nextPage;
    isTransitioning = true;
    lastTransitionAt = Date.now();

    if (nav) nav.setActivePage(nextPage);

    if (updateHash && window.location.hash !== `#${nextPage}`) {
      history.pushState({ page: nextPage }, '', `#${nextPage}`);
    }

    transitions.transitionTo(outgoingEl, incomingEl, {
      instant,
      direction,
      onComplete: () => {
        isTransitioning = false;
      },
    });
  };

  const stepPage = (delta) => {
    const now = Date.now();
    if (isTransitioning || now - lastTransitionAt < TRANSITION_COOLDOWN_MS) return;

    const currentIdx = VALID_PAGES.indexOf(activePage);
    const nextIdx = currentIdx + delta;
    if (nextIdx >= 0 && nextIdx < VALID_PAGES.length) {
      switchToPage(VALID_PAGES[nextIdx]);
    }
  };

  // 1. Render all 5 page views
  renderSections(sectionsContainer, {
    onPageSelect: (pageId) => switchToPage(pageId),
  });

  // 2. Initialize Unnumbered 5-Tab Navigation
  nav = new Navigation({
    onPageSelect: (pageId) => switchToPage(pageId),
  });

  // 3. Activate initial page & sync initial hash
  if (!window.location.hash || !VALID_PAGES.includes(window.location.hash.replace('#', '').toLowerCase())) {
    history.replaceState({ page: activePage }, '', `#${activePage}`);
  }
  nav.setActivePage(activePage);
  const initialEl = document.getElementById(`page-${activePage}`);
  if (initialEl) {
    transitions.animateIn(initialEl, { instant: false, direction: 1 });
  }

  // 4. Sync Browser Back / Forward buttons
  window.addEventListener('hashchange', () => {
    const hashPage = resolvePageFromHash();
    if (hashPage !== activePage) {
      switchToPage(hashPage, { updateHash: false });
    }
  });

  // 5. Wheel Scroll Page Transitions (allows normal inner scroll if page is taller than viewport)
  window.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) < 18) return;

      const docEl = document.documentElement;
      const scrollTop = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = docEl.scrollHeight;

      const atTop = scrollTop <= 4;
      const atBottom = scrollTop + viewportH >= docH - 4;

      if (e.deltaY > 0 && atBottom) {
        const currentIdx = VALID_PAGES.indexOf(activePage);
        if (currentIdx < VALID_PAGES.length - 1) {
          e.preventDefault();
          stepPage(1);
        }
      } else if (e.deltaY < 0 && atTop) {
        const currentIdx = VALID_PAGES.indexOf(activePage);
        if (currentIdx > 0) {
          e.preventDefault();
          stepPage(-1);
        }
      }
    },
    { passive: false }
  );

  // 6. Touch Swipe Page Transitions for Mobile
  let touchStartY = 0;
  let touchStartAtTop = false;
  let touchStartAtBottom = false;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      const docH = document.documentElement.scrollHeight;
      touchStartAtTop = window.scrollY <= 4;
      touchStartAtBottom = window.scrollY + window.innerHeight >= docH - 4;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 48) return;

      if (deltaY > 0 && touchStartAtBottom) {
        stepPage(1);
      } else if (deltaY < 0 && touchStartAtTop) {
        stepPage(-1);
      }
    },
    { passive: true }
  );

  // 7. Keyboard Shortcuts (1-5 to switch pages)
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const idx = parseInt(e.key, 10) - 1;
    if (idx >= 0 && idx < VALID_PAGES.length) {
      switchToPage(VALID_PAGES[idx]);
    }
  });
});
