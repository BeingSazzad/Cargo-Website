import aboutPortTruck from '../assets/about-port-truck.jpg';
import aboutWarehouse from '../assets/about-warehouse.jpg';
import serviceWorkers from '../assets/service-workers.jpg';
import { SectionBadge } from './SectionBadge';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="flex flex-col gap-[32px] lg:gap-[42px]">
        {/* Top Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-[16px]">
            <SectionBadge label="WHY CHOOSE US" />
            <h2 className="font-display text-[44px] sm:text-[54px] lg:text-[62px] leading-[0.98] tracking-[-0.02em] text-[#141414]">
              Why Businesses
              <br />
              Ship With Us
            </h2>
          </div>

          <p className="text-[16px] leading-[24px] text-[#454545] max-w-[390px] lg:pb-1">
            A dedicated shipping partner built for steady schedules, clear
            prices, and simple communication.
          </p>
        </div>

        {/* 5-Card Sleek Bento Grid */}
        <div className="flex flex-col gap-5">
          {/* Row 1 (Sleek 245px–260px Height) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: Vibrant Orange Card with Outline Watermark & Arrow */}
            <div className="lg:col-span-5 relative rounded-[20px] bg-[#F25C05] text-white p-6 sm:p-7 min-h-[240px] sm:min-h-[260px] overflow-hidden flex flex-col justify-between gap-5 shadow-md group">
              <div>
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                  aria-hidden="true"
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>

              {/* Subtle Cropped Watermark Cube */}
              <svg
                width="175"
                height="175"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-5 -bottom-6 text-white/14"
              >
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>

              <div className="relative z-10 flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-[300px]">
                  <h3 className="font-display text-[25px] sm:text-[27px] leading-[1.08] tracking-[-0.02em] text-white">
                    On-Time Deliveries
                  </h3>
                  <p className="text-[14.5px] leading-[21px] text-white/88">
                    Weekly sailings and flights keep your stock arriving right on
                    schedule.
                  </p>
                </div>

                <a
                  href="#how-it-works"
                  aria-label="See how shipping stays on schedule"
                  className="size-[38px] rounded-full bg-white text-[#F25C05] flex items-center justify-center shrink-0 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Card 2: Wide Port Truck Showcase with Bottom Overlay & Arrow */}
            <div className="lg:col-span-7 relative rounded-[20px] overflow-hidden min-h-[240px] sm:min-h-[260px] bg-[#141414] flex flex-col justify-end group">
              <img
                src={aboutPortTruck}
                alt="Freight truck carrying cargo container past orange port cranes"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/92 via-[#141414]/35 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-7 flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-[400px]">
                  <h3 className="font-display text-[25px] sm:text-[27px] leading-[1.08] tracking-[-0.02em] text-white">
                    Worldwide Routes
                  </h3>
                  <p className="text-[14.5px] leading-[21px] text-white/85">
                    Direct port and road connections across Asia, Europe, the
                    Americas, and Oceania.
                  </p>
                </div>

                <a
                  href="#coverage"
                  aria-label="Explore worldwide shipping coverage"
                  className="size-[38px] rounded-full bg-white text-[#141414] hover:bg-[#F25C05] hover:text-white flex items-center justify-center shrink-0 shadow-sm transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Row 2 (Fixed 225px–235px Bento Height) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Card 3: Logistics Team Visual */}
            <div className="md:col-span-4 rounded-[20px] overflow-hidden h-[225px] sm:h-[235px] relative bg-[#141414] group">
              <img
                src={serviceWorkers}
                alt="Logistics coordinators in safety vests inspecting freight inventory"
                className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/35 via-transparent to-transparent"
              />
            </div>

            {/* Card 4: Neutral Surface Card with Orange Outline Arrow */}
            <div className="md:col-span-4 rounded-[20px] p-6 h-[225px] sm:h-[235px] bg-[#F5F5F5] border border-[#141414]/8 flex flex-col justify-between gap-4">
              <div>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#F25C05]"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M16 16h5v5" />
                </svg>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[22px] sm:text-[24px] leading-[1.08] tracking-[-0.02em] text-[#141414]">
                    Clear Status Updates
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[#454545]">
                    Follow port stops and delivery alerts directly from your
                    coordinator.
                  </p>
                </div>

                <a
                  href="#services"
                  aria-label="View tracking and freight services"
                  className="size-[36px] rounded-full border border-[#F25C05] text-[#F25C05] hover:bg-[#F25C05] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Card 5: Full-Bleed Warehouse Photo with Dark Gradient Overlay */}
            <div className="md:col-span-4 relative rounded-[20px] overflow-hidden h-[225px] sm:h-[235px] bg-[#141414] text-white p-6 flex flex-col justify-between gap-4 group">
              <img
                src={aboutWarehouse}
                alt="Organized warehouse pallet racks ready for dispatch"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/92 via-[#141414]/55 to-[#141414]/45"
              />

              <div className="relative z-10">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white drop-shadow-xs"
                  aria-hidden="true"
                >
                  <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                  <path d="M7 7h.01" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col gap-1.5">
                <h3 className="font-display text-[22px] sm:text-[24px] leading-[1.08] tracking-[-0.02em] text-white">
                  Transparent Pricing
                </h3>
                <p className="text-[14px] leading-[20px] text-white/85">
                  No surprise fees. Clear container and air freight rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
