/**
 * Single-Line Executive Top Navigation (5-Page View Switcher)
 */
import { PORTFOLIO_DATA } from '../data/resume.js';

export const NAV_ITEMS = PORTFOLIO_DATA.navItems;

export class Navigation {
  constructor({ onPageSelect } = {}) {
    this.onPageSelect = onPageSelect;
    this.activePage = 'intro';
    this.init();
  }

  init() {
    this.renderTopNav();
  }

  renderTopNav() {
    const topNav = document.createElement('header');
    topNav.className =
      'fixed top-0 left-0 right-0 z-40 px-5 sm:px-10 lg:px-14 border-b border-white/[0.08] bg-[#050507]/80 backdrop-blur-xl';

    topNav.innerHTML = `
      <div class="h-16 flex items-center justify-between gap-4">
        <a
          href="#intro"
          data-page-target="intro"
          class="tactile-btn text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          ${PORTFOLIO_DATA.identity.name}
        </a>

        <!-- Desktop 5-Page Tab Switcher -->
        <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.08] shrink-0">
          ${NAV_ITEMS.map(
            (item) => `
            <button
              type="button"
              data-page-target="${item.id}"
              class="nav-page-btn tactile-btn px-4 py-1.5 rounded-full text-xs font-medium text-[#A1A1AA] whitespace-nowrap transition-[color,background-color,transform] duration-200"
            >
              ${item.label}
            </button>
          `
          ).join('')}
        </nav>

        <div class="flex items-center shrink-0">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-medium tracking-[0.06em] text-[#A1A1AA] whitespace-nowrap">
            <span class="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0"></span>
            <span>${PORTFOLIO_DATA.identity.statusBadge}</span>
          </span>
        </div>
      </div>

      <!-- Mobile Page Switcher Bar -->
      <nav aria-label="Mobile navigation" class="md:hidden flex items-center gap-1 pb-3 overflow-x-auto">
        ${NAV_ITEMS.map(
          (item) => `
          <button
            type="button"
            data-page-target="${item.id}"
            class="nav-page-btn tactile-btn px-3 py-1.5 rounded-full text-xs font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-[color,background-color,transform] duration-200"
          >
            ${item.label}
          </button>
        `
        ).join('')}
      </nav>
    `;

    topNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page-target]');
      if (btn) {
        e.preventDefault();
        const pageId = btn.getAttribute('data-page-target');
        if (pageId && this.onPageSelect) {
          this.onPageSelect(pageId);
        }
      }
    });

    document.body.appendChild(topNav);
    this.topNavEl = topNav;
    this.setActivePage('intro');
  }

  setActivePage(pageId) {
    this.activePage = pageId;
    if (!this.topNavEl) return;

    const buttons = this.topNavEl.querySelectorAll('.nav-page-btn');
    buttons.forEach((btn) => {
      const target = btn.getAttribute('data-page-target');
      if (target === pageId) {
        btn.className =
          'nav-page-btn tactile-btn px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-[#050507] whitespace-nowrap shrink-0 transition-[color,background-color,transform] duration-200';
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.className =
          'nav-page-btn tactile-btn px-3.5 py-1.5 rounded-full text-xs font-medium text-[#A1A1AA] nav-link-hover whitespace-nowrap shrink-0 transition-[color,background-color,transform] duration-200';
        btn.removeAttribute('aria-current');
      }
    });
  }
}
