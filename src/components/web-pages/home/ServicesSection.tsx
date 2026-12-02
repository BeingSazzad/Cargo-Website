import { useState } from 'react';
import iconMinusSvg from '../../../assets/icon-minus.svg';
import iconPlusSvg from '../../../assets/icon-plus.svg';
import playTriangleSvg from '../../../assets/play-triangle.svg';
import serviceWorkersImg from '../../../assets/service-workers.jpg';
import { SERVICE_ITEMS } from '../../../Mockdata';
import { SectionBadge } from '../../ui/SectionBadge';

interface ServicesSectionProps {
  onPlayVideo: () => void;
}

export function ServicesSection({ onPlayVideo }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string>('freight');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="services"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="flex flex-col gap-[50px] lg:gap-[80px]">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-[24px] lg:gap-[20px]">
          <div className="w-full lg:w-[757.39px] shrink-0">
            <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414] max-w-[620px]">
              Simple Shipping
              <br />
              For Every Load
            </h2>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-[20px] lg:gap-[36px]">
            <SectionBadge label="SERVICE" />
            <p className="text-[16px] leading-[24px] text-[#454545] max-w-[429px]">
              Book containers, warehouse storage, and local delivery
              <br className="hidden sm:inline" /> all in one place.
            </p>
          </div>
        </div>

        {/* Bottom Content: Accordion + Workers Image */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-[32px] lg:gap-[20px]">
          {/* Left Accordion */}
          <div className="flex-1 lg:max-w-[640px]">
            <div className="flex flex-col">
              {SERVICE_ITEMS.slice(0, 4).map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#F25C05] rounded-[20px] mb-[20px] border-b border-black/10'
                        : 'border-b border-[#313131]/22 rounded-t-[20px]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between px-[20px] py-[20px] text-left cursor-pointer ${
                        isOpen ? 'border-b border-white/20' : ''
                      }`}
                    >
                      <span
                        className={`font-display text-[24px] leading-[30px] tracking-[-0.02em] ${
                          isOpen ? 'text-white' : 'text-[#141414]'
                        }`}
                      >
                        {item.title}
                      </span>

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
                      <div className="px-[20px] py-[25px]">
                        <div className="flex flex-col sm:flex-row items-stretch gap-[24px] sm:gap-[30px]">
                          {/* Number + Image */}
                          <div className="flex-1 flex items-start gap-[22px] min-h-[186px]">
                            <span className="font-display text-[32px] leading-[32px] text-white/85 shrink-0">
                              {item.number}
                            </span>
                            <div className="flex-1 sm:w-[233.97px] h-[185px] rounded-[20px] overflow-hidden">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          {/* Tags + Copy */}
                          <div className="flex-1 flex flex-col justify-between gap-[24px]">
                            <div className="flex flex-wrap gap-[10px]">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="bg-white text-[#141414] rounded-[20px] px-[8px] py-[3px] text-[16px] leading-[24px]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <p className="text-[16px] leading-[24px] text-white">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Feature Photo with Play Button */}
          <div className="flex-1 flex justify-end">
            <div className="relative w-full lg:w-[518.39px] min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] rounded-[20px] overflow-hidden flex items-center justify-center group">
              <img
                src={serviceWorkersImg}
                alt="Warehouse logistics specialists inspecting cargo"
                className="absolute inset-0 w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors" />
              <button
                type="button"
                onClick={onPlayVideo}
                aria-label="Play warehouse operations video"
                className="relative z-10 bg-[#F25C05] size-[60px] rounded-[30px] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src={playTriangleSvg}
                  alt=""
                  width={20}
                  height={23}
                  className="w-[20px] h-[22.84px] ml-[2px]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
