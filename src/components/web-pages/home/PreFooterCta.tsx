import ctaFreighterFlight from '../../../assets/cta-freighter-flight.jpg';
import { ActionButton } from '../../ui/ActionButton';

export function PreFooterCta() {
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
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-9 sm:py-11 flex items-center justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-[460px]">
            <h2 className="font-display text-[36px] sm:text-[44px] lg:text-[48px] leading-none tracking-[-0.02em] text-white">
              Need any help?
              <br />
              Contact us!
            </h2>

            <div>
              <ActionButton label="Call Now" href="tel:+6561234567" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
