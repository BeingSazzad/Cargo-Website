import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ActionButton } from '../ui/ActionButton';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Coverage', to: '/coverage' },
  { label: 'FAQ', to: '/faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="w-full bg-white sticky top-0 z-40 border-b border-[#141414]/8">
      <div className="max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-4 flex items-center justify-between gap-5">
        <Link
          to="/"
          className="shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F25C05] rounded"
          aria-label="Nexport Home"
        >
          <BrandLogo variant="dark" size="sm" />
        </Link>

        {/* Exact Same 5 Navigation Links as Home Hero */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[14.5px] leading-none transition-colors ${
                  isActive
                    ? 'text-[#F25C05] font-semibold'
                    : 'text-[#141414]/75 hover:text-[#141414] font-medium'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ActionButton label="Contact Us" to="/contact" />
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full border border-[#141414]/15 text-[#141414] hover:bg-[#FFF4EC] hover:text-[#F25C05] transition-colors cursor-pointer"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg
              width="20"
              height="20"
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
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#141414]/10 bg-white px-5 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2.5 px-3 rounded-xl text-[15px] ${
                      isActive
                        ? 'bg-[#FFF4EC] text-[#F25C05] font-semibold'
                        : 'text-[#141414] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-[15px] font-semibold text-[#F25C05] hover:bg-[#FFF4EC]"
              >
                Contact Us →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
