import { useState } from 'react';
import { FAQ_ITEMS } from '../data/cargoData';
import { ActionButton } from './ActionButton';
import { SectionBadge } from './SectionBadge';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>('track-shipment');
  const [showAll, setShowAll] = useState(false);
  const displayedFaqs = showAll ? FAQ_ITEMS : FAQ_ITEMS.slice(0, 5);

  return (
    <section
      id="faq"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="flex flex-col lg:flex-row items-start justify-between gap-[40px] lg:gap-[64px]">
        {/* Left Column: Badge + Headline + View More Toggle */}
        <div className="w-full lg:w-[500px] shrink-0 flex flex-col items-start gap-[20px]">
          <SectionBadge label="FAQS" />
          <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414]">
            Got Questions?
            <br />
            Quick Answers
          </h2>
          <p className="text-[16px] leading-[24px] text-[#454545] max-w-[380px]">
            Everything you need to know about shipping routes, customs papers,
            and delivery schedules.
          </p>
          <div className="pt-1">
            <ActionButton
              label={showAll ? 'Show Less' : 'View More'}
              onClick={() => setShowAll((prev) => !prev)}
            />
          </div>
        </div>

        {/* Right Column: Side-by-Side Pill Accordion */}
        <div className="flex-1 flex flex-col gap-[14px]">
          {displayedFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() =>
                    setOpenId((prev) => (prev === item.id ? '' : item.id))
                  }
                  aria-expanded={isOpen}
                  className={`w-full px-5 sm:px-6 py-4 rounded-[14px] flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[#F25C05] text-white'
                      : 'bg-[#F5F5F5] text-[#141414] hover:bg-[#ECECEC]'
                  }`}
                >
                  <span className="font-display text-[19px] sm:text-[21px] leading-tight tracking-[-0.02em]">
                    {item.question}
                  </span>

                  <span
                    className={`size-[26px] flex items-center justify-center shrink-0 ${
                      isOpen ? 'text-white' : 'text-[#141414]'
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M3 8h10" />
                      {!isOpen && <path d="M8 3v10" />}
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pt-4 pb-2">
                    <p className="text-[15.5px] leading-[24px] text-[#454545] max-w-[640px]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
