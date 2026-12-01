import { useState, type FormEvent } from 'react';
import worldMapSvg from '../assets/world-map.svg';
import { SERVICE_ITEMS } from '../data/cargoData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenQuote: () => void;
}

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'Blog', href: '#blog' },
  { label: 'FAQ', href: '#faq' },
];

export function Footer({ onOpenQuote }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer-contact"
      className="relative z-10 w-full bg-[#111111] bg-gradient-to-b from-[#171514] via-[#121212] to-[#0E0E0E] rounded-t-[44px] sm:rounded-t-[72px] overflow-hidden pt-[128px] sm:pt-[144px]"
    >
      {/* Subtle Faded World Map Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle top edge highlight & warm ambient bounce beneath PreFooter CTA */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        <div
          className="absolute inset-x-0 top-0 h-[280px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 190px at 50% 0%, rgba(242, 92, 5, 0.065) 0%, rgba(242, 92, 5, 0.015) 48%, transparent 100%)',
          }}
        />

        {/* Radial-masked faded world map continents with strong downward fade */}
        <div
          className="absolute inset-x-0 top-[24px] bottom-0 flex items-start justify-center"
          style={{
            maskImage:
              'radial-gradient(ellipse 80% 58% at 50% 24%, black 10%, rgba(0, 0, 0, 0.32) 48%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 58% at 50% 24%, black 10%, rgba(0, 0, 0, 0.32) 48%, transparent 78%)',
          }}
        >
          <img
            src={worldMapSvg}
            alt=""
            className="w-full max-w-[1440px] h-full object-cover object-top brightness-0 invert opacity-[0.04]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/90 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[40px] lg:gap-[32px]">
          {/* Column 1: Brand + Tagline */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <a href="#home" aria-label="Nexport Home" className="inline-block w-fit">
              <BrandLogo variant="light" size="sm" />
            </a>
            <p className="text-[14.5px] leading-[22px] text-white/70 max-w-[260px]">
              The faster, easier way to book and manage your global shipments.
            </p>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h2 className="font-display text-[22px] leading-none tracking-[-0.02em] text-white">
              Company
            </h2>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14.5px] leading-[22px] text-white/75 hover:text-[#F25C05] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="text-[14.5px] leading-[22px] text-white/75 hover:text-[#F25C05] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services (matches SERVICE_ITEMS 1:1) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h2 className="font-display text-[22px] leading-none tracking-[-0.02em] text-white">
              Services
            </h2>
            <ul className="flex flex-col gap-3">
              {SERVICE_ITEMS.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[14.5px] leading-[22px] text-white/75 hover:text-[#F25C05] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter + Circular Social Icons */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h2 className="font-display text-[22px] leading-none tracking-[-0.02em] text-white">
              Join our newsletter
            </h2>

            {subscribed ? (
              <div className="border-b border-[#F25C05] pb-2.5 flex items-center justify-between">
                <span className="text-[14px] text-[#FF7E2E]">
                  Thanks for subscribing!
                </span>
                <button
                  type="button"
                  onClick={() => setSubscribed(false)}
                  className="text-[12px] text-white/60 hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="border-b border-white/25 focus-within:border-[#F25C05] pb-2.5 flex items-center justify-between gap-3 transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="text-[#F25C05] hover:text-[#FF7E2E] transition-transform hover:translate-x-0.5 cursor-pointer shrink-0"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4.5 4.5L13.5 13.5" />
                    <path d="M13.5 6V13.5H6" />
                  </svg>
                </button>
              </form>
            )}

            {/* Circular Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#home"
                aria-label="Nexport on X"
                className="size-[40px] rounded-full border border-[#F25C05] text-[#F25C05] hover:bg-[#F25C05] hover:text-white flex items-center justify-center transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="#home"
                aria-label="Nexport on Instagram"
                className="size-[40px] rounded-full border border-white/30 text-white hover:border-[#F25C05] hover:text-[#F25C05] flex items-center justify-center transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="#home"
                aria-label="Nexport on LinkedIn"
                className="size-[40px] rounded-full border border-white/30 text-white hover:border-[#F25C05] hover:text-[#F25C05] flex items-center justify-center transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="#home"
                aria-label="Nexport on Facebook"
                className="size-[40px] rounded-full border border-white/30 text-white hover:border-[#F25C05] hover:text-[#F25C05] flex items-center justify-center transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider Hairline Above Brand Watermark */}
        <div className="mt-10 sm:mt-12 border-t border-white/10" />
      </div>

      {/* Bottom Atmospheric Orange Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[320px] sm:h-[380px]"
        style={{
          background:
            'radial-gradient(ellipse 85% 95% at 50% 100%, rgba(242, 92, 5, 0.42) 0%, rgba(190, 62, 4, 0.22) 44%, transparent 82%)',
        }}
      />

      {/* Giant Brand Watermark + Bottom Legal Bar */}
      <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pt-6 sm:pt-8 pb-7 sm:pb-9">
        <div
          aria-hidden="true"
          className="overflow-hidden select-none pointer-events-none"
        >
          <p className="font-display text-[clamp(74px,16.5vw,232px)] leading-[0.86] tracking-[-0.02em] text-center uppercase text-white/[0.14] whitespace-nowrap">
            NEXPORT
          </p>
        </div>

        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-white/65">
          <p>© 2026 Nexport. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                setLegalDoc('privacy');
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                setLegalDoc('terms');
              }}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Lightweight Preview Modal for Upcoming Legal Pages */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-white rounded-[20px] max-w-[480px] w-full p-6 sm:p-8 shadow-2xl text-[#141414]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-[28px] leading-none">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="size-9 rounded-full bg-[#F5F5F5] hover:bg-[#EBEBEB] flex items-center justify-center cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>
            <p className="text-[15px] leading-[24px] text-[#454545]">
              {legalDoc === 'privacy'
                ? 'Dedicated Privacy Policy page coming soon. Any contact or quote details submitted on Nexport are used only to prepare your shipping rates and reply to your inquiry.'
                : 'Dedicated Terms & Conditions page coming soon. Shipping schedules, customs clearance, and container rates depend on origin, destination port rules, and cargo weight.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
