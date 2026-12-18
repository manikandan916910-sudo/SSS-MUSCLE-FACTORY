import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeView: 'home' | 'login';
  onNavigateSection: (sectionId: string) => void;
  onOpenLogin: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'membership', label: 'Membership' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'programs', label: 'Programs' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeView, onNavigateSection, onOpenLogin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleLoginClick = () => {
    setMobileOpen(false);
    onOpenLogin();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080809]/92 backdrop-blur-md border-b border-neutral-800/90">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded cursor-pointer"
        >
          SSS <span className="text-[#DC2626]">MUSCLE</span> FACTORY
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-300"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="relative py-1 text-neutral-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FACC15] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#FACC15]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleLoginClick}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
              activeView === 'login'
                ? 'bg-[#FACC15] text-[#080809]'
                : 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center h-11 w-11 rounded border border-neutral-800 bg-[#111113] text-neutral-200 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-800 bg-[#0B0B0D] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="flex w-full items-center justify-between py-3 px-2 text-left text-base font-medium text-neutral-200 hover:text-[#FACC15] border-b border-neutral-900 transition-colors cursor-pointer"
              >
                <span>{link.label}</span>
              </button>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={handleLoginClick}
                className="w-full py-3 px-4 text-center text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Login
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
