import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO, type ViewId } from '../data/portfolio';
import { EASE_LUXURY, ScrollProgressBar } from './motion';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

export function Navbar({ activeView, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: ViewId) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('overview');
          }}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F4F4F5]"
        >
          <span className="h-2 w-2 rounded-full bg-[#10B981] transition-transform duration-200 group-hover:scale-125" />
          <span>{PORTFOLIO.identity.name}</span>
        </a>

        {/* Desktop Links with Active View Indicator & Hover Underline Draw */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {PORTFOLIO.navLinks.map((link) => {
            const isActive = activeView === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`group relative py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-[#F4F4F5]' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <span>{link.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ duration: 0.32, ease: EASE_LUXURY }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#10B981]/75 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 sm:inline-flex ${
              activeView === 'contact'
                ? 'border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]'
                : 'border-white/[0.10] bg-[#121215] text-[#F4F4F5] hover:border-[#10B981]/50 hover:text-[#10B981]'
            }`}
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121215] text-[#F4F4F5] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_LUXURY }}
            className="border-t border-white/[0.08] bg-[#09090B]/95 px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {PORTFOLIO.navLinks.map((link) => {
                const isActive = activeView === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#10B981]/10 text-[#10B981]'
                        : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Global Top Scroll-Progress Indicator Bar */}
      <ScrollProgressBar />
    </header>
  );
}
