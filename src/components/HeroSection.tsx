import { useState } from 'react';
import aboutAvatar1 from '../assets/about-avatar-1.png';
import aboutAvatar2 from '../assets/about-avatar-2.png';
import heroCardThumb from '../assets/hero-card-thumb.jpg';
import testimonialAvatar from '../assets/testimonial-avatar.png';
import testimonialSlide3 from '../assets/testimonial-slide-3.jpg';
import { ActionButton } from './ActionButton';
import { BrandLogo } from './BrandLogo';

interface HeroSectionProps {
  onPlayVideo: () => void;
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About Us', href: '#about', active: false },
  { label: 'Services', href: '#services', active: false },
  { label: 'Coverage', href: '#coverage', active: false },
  { label: 'FAQ', href: '#faq', active: false },
];

export function HeroSection({ onPlayVideo, onOpenQuote }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section id="home" className="w-full px-3 sm:px-5 pt-3 sm:pt-4 pb-3 sm:pb-4">
      <div className="relative max-w-[1865px] mx-auto rounded-[24px] overflow-hidden min-h-[640px] sm:min-h-[calc(100svh-32px)] flex flex-col justify-between bg-[#141414]">
        {/* Background Photo: Golden-hour port with orange cranes & container vessel */}
        <img
          src={heroCardThumb}
          alt="Cargo ship docked under orange port cranes at golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Charcoal + Warm Contrast Scrims Matching Nexport Palette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141414]/88 via-[#141414]/50 to-[#141414]/20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141414]/58 via-transparent to-[#141414]/78 pointer-events-none"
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
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-[14.5px] leading-none transition-colors ${
                    item.active
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white font-medium'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Dual CTA Pair + Mobile Toggle */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <a
                href="#footer-contact"
                className="hidden sm:inline-flex items-center justify-center bg-white text-[#141414] hover:bg-[#F5F5F5] rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors shadow-sm"
              >
                Contact Us
              </a>

              <button
                type="button"
                onClick={onOpenQuote}
                className="hidden sm:inline-flex items-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer shadow-md"
              >
                <span>Get a Quote</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>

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
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-2.5 rounded-xl text-[15px] text-white hover:bg-white/10"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#footer-contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-[15px] text-white hover:bg-white/10"
                  >
                    Contact Us
                  </a>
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

        {/* Middle Hero Content: Staggered 2-Line Headline + Rating Pill */}
        <div className="relative z-20 max-w-[1300px] w-full mx-auto px-5 sm:px-8 xl:px-0 py-[28px] lg:py-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col flex-1 max-w-[820px]">
              <h1 className="font-display text-[clamp(52px,9.2vw,132px)] leading-[0.88] tracking-[-0.03em] uppercase">
                <span className="block text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.45)]">
                  GLOBAL
                </span>
                <span className="block text-[#FF7E2E] ml-[12%] sm:ml-[22%] lg:ml-[26%] drop-shadow-[0_6px_26px_rgba(0,0,0,0.45)]">
                  CARGO
                </span>
              </h1>
            </div>

            {/* Right Rating Pill */}
            <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full pl-2 pr-3 py-1.5 w-fit self-start lg:self-center">
              <div className="flex items-center">
                <img
                  src={aboutAvatar1}
                  alt="Client"
                  className="size-[30px] rounded-full object-cover border-2 border-white/80"
                />
                <img
                  src={aboutAvatar2}
                  alt="Client"
                  className="size-[30px] rounded-full object-cover border-2 border-white/80 -ml-2"
                />
                <img
                  src={testimonialAvatar}
                  alt="Client"
                  className="size-[30px] rounded-full object-cover border-2 border-white/80 -ml-2"
                />
              </div>
              <span className="bg-white text-[#141414] rounded-full px-3 py-1 text-[12.5px] font-semibold whitespace-nowrap">
                4.8/5 Client Rating
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Foreground Row: Copy + CTA Left, Glass Delivery Card Right */}
        <div className="relative z-30 max-w-[1300px] w-full mx-auto px-5 sm:px-8 xl:px-0 pb-[28px] sm:pb-[40px]">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-[24px]">
            {/* Left Copy & Action Button */}
            <div className="flex flex-col gap-[18px] max-w-[420px]">
              <p className="text-[15.5px] leading-[24px] text-white/90">
                We ship your goods by sea, air, and road. Clear prices, customs
                help, and live updates from pickup to delivery.
              </p>

              <div>
                <ActionButton label="Get Shipping Price" onClick={onOpenQuote} />
              </div>
            </div>

            {/* Right Translucent Feature Card */}
            <div className="w-full sm:w-[430px] bg-[#141414]/55 backdrop-blur-md border border-white/20 rounded-[20px] p-3.5 flex flex-col sm:flex-row items-stretch gap-4 shadow-2xl">
              <div className="relative w-full sm:w-[150px] h-[135px] sm:h-auto min-h-[122px] rounded-[14px] overflow-hidden shrink-0 group">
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

              <div className="flex-1 flex flex-col justify-between gap-3 py-0.5">
                <div>
                  <h2 className="font-display text-[22px] leading-none tracking-[-0.02em] text-white mb-2">
                    Fast Delivery
                  </h2>
                  <p className="text-[13.5px] leading-[19px] text-white/80">
                    Your cargo arrives on schedule with clear tracking at every
                    stop.
                  </p>
                </div>

                <div>
                  <ActionButton label="Get Started" href="#how-it-works" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
