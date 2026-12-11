import { ArrowUp } from 'lucide-react';
import { PORTFOLIO, type ViewId } from '../data/portfolio';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#A1A1AA] sm:flex-row sm:px-8">
        <div>
          © 2026 {PORTFOLIO.identity.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
        </div>

        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-[#0D0D10] px-3.5 py-1.5 text-xs text-[#F4F4F5] transition-colors hover:border-white/30 hover:text-white"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
