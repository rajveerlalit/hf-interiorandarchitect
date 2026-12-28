import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';

interface HeaderProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onBookConsultation }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E4E0D8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[21px] sm:text-[23px] font-semibold tracking-tight text-[#171715] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57544E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#171715] hover:underline underline-offset-4 decoration-[#1F332B]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden md:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#171715] hover:bg-[#EFECE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4E0D8] bg-[#F8F7F4] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium text-[#171715] border-b border-[#E4E0D8]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookConsultation();
            }}
            className="mt-3 w-full py-3 px-4 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors"
          >
            Book Consultation
          </button>
        </nav>
      )}
    </header>
  );
}
