import { useState } from 'react';
import iconMinusSvg from '../../assets/icon-minus.svg';
import iconPlusSvg from '../../assets/icon-plus.svg';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { HowItWorksSection } from '../../components/web-pages/home/HowItWorksSection';
import { SERVICE_ITEMS } from '../../Mockdata';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setQuoteOpen, setServiceFilter } from '../../redux/slices/cargoSlice';
import type { ServiceMode } from '../../types/cargo';

const SERVICE_TABS: { label: string; value: ServiceMode }[] = [
  { label: 'All Services', value: 'all' },
  { label: 'Sea Freight', value: 'sea' },
  { label: 'Air Cargo', value: 'air' },
  { label: 'Road & Tracking', value: 'road' },
  { label: 'Customs & Storage', value: 'customs' },
];

export function ServicesPage() {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector((state) => state.cargo.serviceFilter);

  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((item) => item.mode === activeFilter);

  const [selectedId, setSelectedId] = useState<string>(
    SERVICE_ITEMS[0]?.id ?? 'freight',
  );

  const activeService =
    visibleServices.find((item) => item.id === selectedId) ?? visibleServices[0];

  return (
    <PageLayout>
      <PageHero
        badge="SERVICES"
        title={
          <>
            Simple Shipping
            <br />
            For Every Load
          </>
        }
        description="Book full or shared ocean containers, priority air cargo, customs clearance, warehouse sorting, and local delivery trucks."
        action={
          <ActionButton
            label="Request a Quote"
            onClick={() => dispatch(setQuoteOpen(true))}
          />
        }
      />

      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] lg:py-[88px]">
        {/* Clean Underline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-8 border-b border-[#141414]/10 mb-[40px] lg:mb-[52px]">
          {SERVICE_TABS.map((tab) => {
            const isSelected = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  dispatch(setServiceFilter(tab.value));
                  const nextList =
                    tab.value === 'all'
                      ? SERVICE_ITEMS
                      : SERVICE_ITEMS.filter((s) => s.mode === tab.value);
                  if (nextList[0]) setSelectedId(nextList[0].id);
                }}
                className={`pb-3.5 text-[15px] font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#F25C05] text-[#141414] font-semibold'
                    : 'border-transparent text-[#6F6F6F] hover:text-[#141414]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Split: Accordion List Left + Dynamic Photo Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col">
            {visibleServices.map((item) => {
              const isOpen = activeService?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#F25C05] rounded-[20px] my-2 text-white'
                      : 'border-b border-[#141414]/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center justify-between px-5 sm:px-6 py-5 text-left cursor-pointer ${
                      isOpen ? 'border-b border-white/20' : ''
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-display text-[16px] tabular-nums ${
                          isOpen ? 'text-white/80' : 'text-[#F25C05]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.02em] ${
                          isOpen ? 'text-white' : 'text-[#141414]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <span className="size-[15px] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <img
                          src={iconMinusSvg}
                          alt=""
                          width={15}
                          height={1}
                          className="w-[15px] h-[1px]"
                        />
                      ) : (
                        <img
                          src={iconPlusSvg}
                          alt=""
                          width={15}
                          height={15}
                          className="size-[15px]"
                        />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 py-6 flex flex-col gap-5">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-white text-[#141414] rounded-full px-3 py-1 text-[13px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-[16px] leading-[24px] text-white/95">
                        {item.description}
                      </p>

                      <ul className="flex flex-col gap-2 text-[14.5px] leading-[22px] text-white/90 border-t border-white/20 pt-4">
                        {item.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 rounded-full bg-white shrink-0"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <ActionButton
                          label="Request Rate"
                          onClick={() => dispatch(setQuoteOpen(true))}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {activeService && (
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="h-[340px] sm:h-[460px] lg:h-[520px] rounded-[20px] overflow-hidden bg-[#141414]">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-[#141414]/10">
        <HowItWorksSection onOpenQuote={() => dispatch(setQuoteOpen(true))} />
      </div>
    </PageLayout>
  );
}
