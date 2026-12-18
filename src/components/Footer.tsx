import { Facebook, Instagram, Youtube } from 'lucide-react';
import { CONTACT_INFO } from '../data/gymData';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenLogin: () => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'membership', label: 'Membership' },
  { id: 'programs', label: 'Programs' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigateSection, onOpenLogin }: FooterProps) {
  return (
    <footer className="bg-[#060607] text-neutral-300">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateSection('home')}
              className="font-display text-2xl font-extrabold uppercase tracking-wider text-white cursor-pointer"
            >
              SSS <span className="text-[#DC2626]">MUSCLE</span> FACTORY
            </button>
            <p className="mt-3 max-w-sm text-sm text-neutral-400 leading-relaxed">
              Transform Your Body. Transform Your Life. Built on modern equipment, certified
              floor coaching, and consistent daily discipline.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                aria-label="SSS MUSCLE FACTORY on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-800 bg-[#101013] text-neutral-300 hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                aria-label="SSS MUSCLE FACTORY on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-800 bg-[#101013] text-neutral-300 hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                aria-label="SSS MUSCLE FACTORY on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-800 bg-[#101013] text-neutral-300 hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="text-neutral-400 hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Login
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">
              Contact Information
            </h3>
            <div className="mt-4 space-y-3 text-sm text-neutral-400">
              <p className="text-white font-semibold tabular-nums">{CONTACT_INFO.phone}</p>
              <p className="leading-relaxed">{CONTACT_INFO.address}</p>
              <div className="pt-1 space-y-1 text-xs">
                {CONTACT_INFO.hours.map((slot) => (
                  <p key={slot.days} className="tabular-nums">
                    <span className="text-neutral-300">{slot.days}:</span> {slot.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-900 pt-6 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} SSS MUSCLE FACTORY. All rights reserved.</p>
          <p>Strength · Conditioning · Personal Fitness</p>
        </div>
      </div>
    </footer>
  );
}
