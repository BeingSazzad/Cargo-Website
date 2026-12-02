import { useState } from 'react';
import { Link } from 'react-router-dom';
import heroMainImg from '../../../assets/Hero image.png';
import testimonialSlide3 from '../../../assets/testimonial-slide-3.jpg';
import { BrandLogo } from '../../layout/BrandLogo';
import { ActionButton } from '../../ui/ActionButton';

interface HeroSectionProps {
  onPlayVideo: () => void;
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/', active: true },
  { label: 'About Us', to: '/about', active: false },
  { label: 'Services', to: '/services', active: false },
  { label: 'Coverage', to: '/coverage', active: false },
  { label: 'FAQ', to: '/faq', active: false },
];

export function HeroSection({ onPlayVideo, onOpenQuote }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section id="home" className="w-full px-3 sm:px-5 pt-3 sm:pt-4 pb-3 sm:pb-4">
      <div className="relative max-w-[1865px] mx-auto rounded-[24px] overflow-hidden min-h-[640px] sm:min-h-[calc(100svh-32px)] flex flex-col justify-between bg-[#141414]">
        {/* Background Photo: Sea vessel, cargo plane & port truck under orange cranes */}
        <img
          src={heroMainImg}
          alt="Container ship, freight plane, and port truck at golden-hour terminal with orange cranes"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Charcoal Contrast Scrims for Navbar & Headline Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/82 via-[#141414]/38 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141414]/65 via-transparent to-[#141414]/72 pointer-events-none"
        />

        {/* Integrated Top Navbar Inside Hero */}
        <header className="relative z-40 max-w-[1300px] w-full mx-auto px-5 sm:px-8 xl:px-0 pt-[20px] sm:pt-[24px]">
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-white/15">
            <a
              href="#home"
              aria-label="Nexport Home"
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F25C05] rounded"
            >
              <BrandLogo variant="light" size="sm" />
            </a>

            {/* Center Clean Text Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-[14.5px] leading-none transition-colors ${
                    item.active
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white font-medium'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Design-System Action Button + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <ActionButton label="Contact Us" to="/contact" />
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 transition-colors cursor-pointer"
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
                  {mobileMenuOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 bg-[#141414]/92 backdrop-blur-md border border-white/15 rounded-[18px] p-3">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-2.5 rounded-xl text-[15px] text-white hover:bg-white/10"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-[15px] text-white hover:bg-white/10"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenQuote();
                    }}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-[15px] font-semibold text-[#F25C05] hover:bg-white/10 cursor-pointer"
                  >
                    Get a Quote →
                  </button>
                </li>
              </ul>
            </div>
          )}
        </header>

        {/* Middle Hero Content: Staggered 2-Line Headline */}
        <div className="relative z-20 max-w-[1300px] w-full mx-auto px-5 sm:px-8 xl:px-0 py-[28px] lg:py-0">
          <div className="flex flex-col max-w-[820px]">
            <h1 className="font-display text-[clamp(52px,9.2vw,132px)] leading-[0.88] tracking-[-0.03em] uppercase">
              <span className="block text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.45)]">
                GLOBAL
              </span>
              <span className="block text-[#FF7E2E] ml-[12%] sm:ml-[22%] lg:ml-[26%] drop-shadow-[0_6px_26px_rgba(0,0,0,0.45)]">
                CARGO
              </span>
            </h1>
          </div>
        </div>

        {/* Bottom Foreground Row: Copy + CTA Left, Glass Delivery Card Right */}
        <div className="relative z-30 max-w-[1300px] w-full mx-auto px-5 sm:px-8 xl:px-0 pb-[28px] sm:pb-[40px]">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-[24px]">
            {/* Left Copy & Primary Action Button */}
            <div className="flex flex-col gap-[18px] max-w-[420px]">
              <p className="text-[15.5px] leading-[24px] text-white/90">
                We ship your goods by sea, air, and road. Clear prices, customs
                help, and live updates from pickup to delivery.
              </p>

              <div>
                <ActionButton label="Get a Quote" onClick={onOpenQuote} />
              </div>
            </div>

            {/* Right Translucent Feature Card */}
            <div className="w-full sm:w-[410px] bg-[#141414]/55 backdrop-blur-md border border-white/20 rounded-[20px] p-3.5 flex flex-col sm:flex-row items-stretch gap-4 shadow-2xl">
              <div className="relative w-full sm:w-[146px] h-[135px] sm:h-auto min-h-[116px] rounded-[14px] overflow-hidden shrink-0 group">
                <img
                  src={testimonialSlide3}
                  alt="Cargo aircraft loading freight pallets at twilight"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={onPlayVideo}
                  aria-label="Play shipping overview video"
                  className="absolute inset-0 bg-black/25 hover:bg-black/35 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span className="size-10 rounded-full bg-[#F25C05] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <svg
                      width="14"
                      height="16"
                      viewBox="0 0 14 16"
                      fill="currentColor"
                      className="ml-0.5"
                      aria-hidden="true"
                    >
                      <path d="M1 1.5L13 8L1 14.5V1.5Z" />
                    </svg>
                  </span>
                </button>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-2.5 py-1">
                <div>
                  <h2 className="font-display text-[21px] leading-none tracking-[-0.02em] text-white mb-2">
                    Fast Delivery
                  </h2>
                  <p className="text-[13.5px] leading-[19px] text-white/80">
                    Your cargo arrives on schedule with clear tracking at every
                    stop.
                  </p>
                </div>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#FF7E2E] hover:text-white transition-colors w-fit"
                >
                  <span>See how it works</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
