import testimonialSlide2 from '../assets/testimonial-slide-2.jpg';
import { HOW_IT_WORKS_STEPS } from '../data/cargoData';
import { SectionBadge } from './SectionBadge';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="flex flex-col gap-[40px] lg:gap-[52px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-[18px]">
          <SectionBadge label="HOW IT WORKS" centered />
          <h2 className="font-display text-[44px] sm:text-[54px] lg:text-[64px] leading-none tracking-[-0.02em] text-[#141414] max-w-[720px]">
            How Shipping
            <br />
            Works With Us
          </h2>
        </div>

        {/* 4-Card Minimal Row: Step 01, Step 02, Step 03 + Port Photo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] lg:gap-[30px]">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group bg-[#F5F5F5] rounded-[20px] p-[22px] min-h-[245px] border border-[#141414]/6 hover:border-[#F25C05]/35 transition-colors flex flex-col justify-between gap-[22px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="bg-[#141414] group-hover:bg-[#F25C05] transition-colors size-[46px] rounded-[8px] flex items-center justify-center shrink-0">
                  <span className="font-display text-[19px] leading-none text-white">
                    {step.number}
                  </span>
                </div>

                <span className="text-[12.5px] font-medium text-[#6F6F6F] bg-white px-2.5 py-1 rounded-full border border-[#141414]/8">
                  {step.timing}
                </span>
              </div>

              <div className="flex flex-col gap-[12px]">
                <h3 className="font-display text-[22.4px] leading-[1.1] tracking-[-0.02em] text-[#141414]">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[23px] text-[#454545]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

          {/* 4th Card: Golden-Hour Container Vessel Visual */}
          <div className="rounded-[20px] overflow-hidden min-h-[245px] relative bg-[#141414] group">
            <img
              src={testimonialSlide2}
              alt="Container vessel docked under orange port cranes at golden hour"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/30 via-transparent to-[#F25C05]/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
