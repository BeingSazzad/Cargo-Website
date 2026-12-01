import ctaFreighterFlight from '../assets/cta-freighter-flight.jpg';
import { ActionButton } from './ActionButton';

interface PreFooterCtaProps {
  onOpenQuote: () => void;
}

export function PreFooterCta({ onOpenQuote }: PreFooterCtaProps) {
  return (
    <section
      aria-label="Contact Nexport"
      className="relative z-20 w-full px-5 sm:px-8 xl:px-0 pt-4 -mb-[72px]"
    >
      <div className="max-w-[1300px] mx-auto rounded-[24px] overflow-hidden bg-[#F25C05] shadow-2xl relative">
        {/* Right-Side Ascending Cargo Aircraft Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[62%] bg-[#F25C05]"
        >
          <img
            src={ctaFreighterFlight}
            alt=""
            className="w-full h-full object-cover object-center grayscale contrast-[1.14] brightness-[1.06] mix-blend-luminosity opacity-35 md:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F25C05] via-[#F25C05]/85 md:via-[#F25C05]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F25C05]/60 via-transparent to-[#F25C05]/25 md:hidden" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-9 sm:py-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-[440px]">
            <h2 className="font-display text-[36px] sm:text-[44px] lg:text-[48px] leading-none tracking-[-0.02em] text-white">
              Need any help?
              <br />
              Contact us!
            </h2>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-[13px] text-white/80 leading-snug">
                  Talk to our team
                </p>
                <a
                  href="tel:+6561234567"
                  className="text-[18px] sm:text-[20px] font-semibold text-white hover:underline"
                >
                  +65 6123 4567
                </a>
              </div>

              <ActionButton label="Get a Quote" onClick={onOpenQuote} />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 mr-auto ml-8">
            <svg
              width="58"
              height="26"
              viewBox="0 0 58 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="text-white/75"
            >
              <path
                d="M5 10C12 3 22 4 28 13C34 22 44 21 53 12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M11 11L4.5 10.5L6.5 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <button
              type="button"
              onClick={onOpenQuote}
              aria-label="Open contact and quote form"
              className="size-[52px] rounded-full border border-white/65 bg-white/10 backdrop-blur-xs text-white hover:bg-white hover:text-[#F25C05] flex items-center justify-center transition-all cursor-pointer hover:scale-105"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
