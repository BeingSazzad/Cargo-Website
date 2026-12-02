import { useState } from 'react';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { FAQ_ITEMS } from '../../Mockdata';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setFaqCategoryFilter } from '../../redux/slices/cargoSlice';
import type { FaqCategory } from '../../types/cargo';

const FAQ_TABS: FaqCategory[] = [
  'All',
  'Bookings',
  'Rates',
  'Customs & Tracking',
];

export function FaqPage() {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector(
    (state) => state.cargo.faqCategoryFilter,
  );
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <PageLayout>
      <PageHero
        badge="FAQS"
        title={
          <>
            Got Questions?
            <br />
            Quick Answers
          </>
        }
        description="Everything you need to know about pickup timing, container pricing, customs clearance, and delivery updates."
        action={<ActionButton label="Contact Us" to="/contact" />}
      />

      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] lg:py-[88px]">
        {/* Topic Underline Filter */}
        <div className="flex flex-wrap gap-6 sm:gap-8 border-b border-[#141414]/10 mb-[40px]">
          {FAQ_TABS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => dispatch(setFaqCategoryFilter(category))}
                className={`pb-3.5 text-[15px] font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#F25C05] text-[#141414] font-semibold'
                    : 'border-transparent text-[#6F6F6F] hover:text-[#141414]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean Single-Column FAQ Pills */}
        <div className="max-w-[860px] flex flex-col gap-[14px]">
          {visibleFaqs.map((item) => {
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
                    <p className="text-[15.5px] leading-[24px] text-[#454545] max-w-[700px]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </PageLayout>
  );
}
