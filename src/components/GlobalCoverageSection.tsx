import { useState } from 'react';
import aboutPortTruck from '../assets/about-port-truck.jpg';
import aboutWarehouse from '../assets/about-warehouse.jpg';
import heroCardThumb from '../assets/hero-card-thumb.jpg';
import testimonialSlide2 from '../assets/testimonial-slide-2.jpg';
import testimonialSlide3 from '../assets/testimonial-slide-3.jpg';
import worldMapSvg from '../assets/world-map.svg';
import { SectionBadge } from './SectionBadge';

interface HubLocation {
  id: string;
  city: string;
  hubName: string;
  detail: string;
  xPercent: number;
  yPercent: number;
  image: string;
}

const SHIPPING_HUBS: HubLocation[] = [
  {
    id: 'los-angeles',
    city: 'Los Angeles',
    hubName: 'US West Coast Port',
    detail: 'Sea containers & road trucks',
    xPercent: 14,
    yPercent: 40,
    image: aboutPortTruck,
  },
  {
    id: 'north-atlantic',
    city: 'New York',
    hubName: 'East Coast Hub',
    detail: 'Daily air & ocean routes',
    xPercent: 28,
    yPercent: 34,
    image: testimonialSlide3,
  },
  {
    id: 'sao-paulo',
    city: 'São Paulo',
    hubName: 'South America Hub',
    detail: 'Port clearance & delivery',
    xPercent: 31,
    yPercent: 75,
    image: heroCardThumb,
  },
  {
    id: 'london',
    city: 'London',
    hubName: 'London Gateway Port',
    detail: 'UK & Europe sea hub',
    xPercent: 52.5,
    yPercent: 38,
    image: heroCardThumb,
  },
  {
    id: 'durban',
    city: 'Durban',
    hubName: 'Southern Africa Port',
    detail: 'Weekly container sailings',
    xPercent: 50,
    yPercent: 64,
    image: testimonialSlide2,
  },
  {
    id: 'frankfurt',
    city: 'Frankfurt',
    hubName: 'Central Europe Hub',
    detail: 'Fast air & rail links',
    xPercent: 56,
    yPercent: 31,
    image: aboutWarehouse,
  },
  {
    id: 'dubai',
    city: 'Dubai',
    hubName: 'Middle East & Asia Hub',
    detail: 'Sea-to-air cargo transfers',
    xPercent: 64,
    yPercent: 48,
    image: testimonialSlide2,
  },
  {
    id: 'singapore',
    city: 'Singapore',
    hubName: 'Asia-Pacific HQ',
    detail: 'Main port & dispatch desk',
    xPercent: 74,
    yPercent: 57,
    image: aboutPortTruck,
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    hubName: 'East Asia Terminal',
    detail: 'Express port & air service',
    xPercent: 78.5,
    yPercent: 34,
    image: testimonialSlide3,
  },
  {
    id: 'sydney',
    city: 'Sydney',
    hubName: 'Australia Port Hub',
    detail: 'Direct Pacific sea routes',
    xPercent: 80,
    yPercent: 80,
    image: aboutPortTruck,
  },
];

export function GlobalCoverageSection() {
  const [activeHubId, setActiveHubId] = useState<string>('london');
  const activeHub =
    SHIPPING_HUBS.find((hub) => hub.id === activeHubId) ?? SHIPPING_HUBS[3];

  return (
    <section
      id="coverage"
      className="relative w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[76px] lg:py-[104px]"
    >
      <div className="flex flex-col items-center">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-[16px] mb-[40px] lg:mb-[52px]">
          <SectionBadge label="GLOBAL LOGISTICS" centered />
          <h2 className="font-display text-[44px] sm:text-[54px] lg:text-[64px] leading-none tracking-[-0.02em] text-[#141414] max-w-[700px]">
            Worldwide Shipping
            <br />
            Coverage
          </h2>
        </div>

        {/* Interactive World Map */}
        <div className="relative w-full max-w-[1000px] aspect-[1078/595] mx-auto">
          <img
            src={worldMapSvg}
            alt="World map showing Nexport shipping hubs"
            className="w-full h-full object-contain select-none pointer-events-none"
          />

          {/* Interactive Hub Pins */}
          {SHIPPING_HUBS.map((hub) => {
            const isActive = hub.id === activeHub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHubId(hub.id)}
                onMouseEnter={() => setActiveHubId(hub.id)}
                aria-label={`${hub.city} - ${hub.hubName}`}
                style={{ left: `${hub.xPercent}%`, top: `${hub.yPercent}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none z-10"
              >
                <span
                  className={`flex items-center justify-center rounded-full transition-transform duration-200 ${
                    isActive
                      ? 'size-[22px] sm:size-[26px] bg-[#141414] scale-115 shadow-md'
                      : 'size-[16px] sm:size-[20px] bg-[#141414] group-hover:scale-115'
                  }`}
                >
                  <span
                    className={`rounded-full bg-white flex items-center justify-center ${
                      isActive ? 'size-[14px] sm:size-[16px]' : 'size-[10px] sm:size-[12px]'
                    }`}
                  >
                    <span
                      className={`rounded-full bg-[#F25C05] ${
                        isActive ? 'size-[8px] sm:size-[9px]' : 'size-[5px] sm:size-[6px]'
                      }`}
                    />
                  </span>
                </span>
              </button>
            );
          })}

          {/* Active Hub Tooltip Card */}
          <div
            style={{
              left: `${Math.min(Math.max(activeHub.xPercent, 18), 82)}%`,
              top: `${Math.max(activeHub.yPercent - 5, 16)}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none transition-all duration-200"
          >
            <div className="bg-[#F25C05] text-white rounded-[12px] p-2.5 sm:p-3 shadow-xl flex items-center gap-3 w-[220px] sm:w-[255px]">
              <img
                src={activeHub.image}
                alt={activeHub.city}
                className="size-[46px] sm:size-[54px] rounded-[8px] object-cover shrink-0 border border-white/25"
              />
              <div className="min-w-0">
                <p className="font-semibold text-[14px] leading-tight text-white truncate">
                  {activeHub.city}
                </p>
                <p className="text-[12px] leading-snug text-white/90 truncate">
                  {activeHub.hubName}
                </p>
                <p className="text-[11px] leading-snug text-white/75 truncate mt-0.5">
                  {activeHub.detail}
                </p>
              </div>
            </div>
            {/* Downward pointer arrow */}
            <div className="w-3 h-3 bg-[#F25C05] rotate-45 mx-auto -mt-1.5 shadow-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
