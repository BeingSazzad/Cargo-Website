import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Service', href: '#services' },
  { label: 'Coverage', href: '#coverage' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-40 border-b border-black/5">
      <div className="max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[20px] flex items-center justify-between gap-[20px]">
        <a
          href="#home"
          className="shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F25C05] rounded"
          aria-label="Nexport Home"
        >
          <BrandLogo variant="dark" size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center justify-end">
          <ul className="flex items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="pr-[10px]">
                <a
                  href={link.href}
                  className="block p-[15px] text-[17.6px] leading-[17.6px] text-[#141414] hover:text-[#F25C05] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#footer-contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote();
                }}
                className="block p-[15px] text-[17.6px] leading-[17.6px] text-[#141414] hover:text-[#F25C05] transition-colors"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-black/10 text-[#141414] hover:bg-[#FFF3EC] hover:text-[#F25C05] transition-colors cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/10 bg-white px-5 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 px-3 rounded-lg text-[16px] text-[#141414] hover:bg-[#FFF3EC] hover:text-[#F25C05]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="w-full text-left py-2.5 px-3 rounded-lg text-[16px] font-medium text-[#F25C05] hover:bg-[#FFF3EC] cursor-pointer"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
