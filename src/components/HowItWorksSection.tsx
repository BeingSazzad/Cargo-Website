import { useState } from 'react';
import aboutPortTruck from '../assets/about-port-truck.jpg';
import serviceWorkersImg from '../assets/service-workers.jpg';
import whyChoosePort from '../assets/why-choose-port.jpg';
import { HOW_IT_WORKS_STEPS } from '../data/cargoData';
import { ActionButton } from './ActionButton';
import { SectionBadge } from './SectionBadge';

interface HowItWorksSectionProps {
  onOpenQuote: () => void;
}

const STEP_PREVIEWS = [
  {
    src: whyChoosePort,
    alt: 'Sunlit container port cranes along international shipping lane',
    positionClass: 'object-center',
  },
  {
    src: serviceWorkersImg,
    alt: 'Freight coordinators reviewing customs and warehouse schedules on tablet',
    positionClass: 'object-[50%_20%]',
  },
  {
    src: aboutPortTruck,
    alt: 'Container truck departing port terminal for warehouse delivery',
    positionClass: 'object-center',
  },
] as const;

export function HowItWorksSection({ onOpenQuote }: HowItWorksSectionProps) {
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  return (
    <section
      id="how-it-works"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Editorial Anchor + Primary CTA */}
        <div className="lg:col-span-5 flex flex-col items-start gap-[20px]">
          <SectionBadge label="HOW IT WORKS" />

          <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414]">
            From Quote
            <br />
            To Delivery
          </h2>

          <p className="text-[16px] leading-[24px] text-[#454545] max-w-[400px]">
            Three clear steps from your first quote request to final warehouse
            delivery.
          </p>

          <div className="pt-2">
            <ActionButton label="Get a Quote" onClick={onOpenQuote} />
          </div>
        </div>

        {/* Right Editorial Ledger with Hover Image Reveal & Micro-Animations */}
        <ol className="lg:col-span-7 border-t border-[#141414]/10">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const preview = STEP_PREVIEWS[index];
            const isPinned = pinnedIndex === index;

            return (
              <li
                key={step.number}
                className="relative border-b border-[#141414]/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    setPinnedIndex((prev) => (prev === index ? null : index))
                  }
                  aria-pressed={isPinned}
                  className={`group relative w-full text-left py-7 sm:py-8 px-4 -mx-4 rounded-[16px] flex items-start gap-5 sm:gap-9 transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F25C05] ${
                    isPinned ? 'bg-[#F7F6F4]' : 'hover:bg-[#F7F6F4]/80'
                  }`}
                >
                  {/* Animated Bottom Accent Sweep */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-4 right-4 bottom-0 h-[2px] bg-[#F25C05] origin-left transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isPinned
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />

                  {/* Editorial Numeral with Subtle Slide */}
                  <span
                    className={`font-display text-[32px] sm:text-[38px] leading-none tracking-[-0.02em] text-[#F25C05] tabular-nums w-[48px] sm:w-[60px] shrink-0 pt-0.5 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isPinned
                        ? 'translate-x-1.5'
                        : 'group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5'
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Step Content */}
                  <div className="flex-1 flex flex-col gap-2 sm:pr-[168px]">
                    <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                      {step.title}
                    </h3>

                    <p className="text-[15px] leading-[24px] text-[#454545] max-w-[440px]">
                      {step.description}
                    </p>
                  </div>

                  {/* Right-Side Editorial Photo Reveal on Hover / Focus / Tap */}
                  {preview && (
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block pointer-events-none absolute right-5 top-1/2 w-[144px] h-[90px] rounded-[12px] overflow-hidden shadow-md ring-1 ring-[#141414]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isPinned
                          ? 'opacity-100 scale-100 rotate-0 translate-y-[-50%]'
                          : 'opacity-0 scale-95 -rotate-2 translate-y-[-44%] group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 group-hover:translate-y-[-50%] group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:rotate-0 group-focus-visible:translate-y-[-50%]'
                      }`}
                    >
                      <img
                        src={preview.src}
                        alt={preview.alt}
                        className={`w-full h-full object-cover ${preview.positionClass}`}
                      />
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
