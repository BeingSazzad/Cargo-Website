import trustedClient1 from '../assets/trusted-client-1.png';
import trustedClient2 from '../assets/trusted-client-2.png';
import trustedClient3 from '../assets/trusted-client-3.png';
import whyChooseDock from '../assets/why-choose-dock.png';
import whyChooseRoutes from '../assets/why-choose-routes.png';
import whyChooseShip from '../assets/why-choose-ship.png';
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
          <div className="flex flex-col items-start gap-[20px]">
            <SectionBadge label="WHY CHOOSE US" />
            <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414]">
              Why Shippers
              <br />
              Choose Nexport
            </h2>
          </div>

          <p className="text-[16px] leading-[24px] text-[#454545] max-w-[390px] lg:pb-1">
            A dedicated shipping partner built for steady schedules, clear
            prices, and simple communication.
          </p>
        </div>

        {/* 5-Card Bento Grid Matched to Figma Node 58:7088 */}
        <div className="flex flex-col gap-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: Orange Brand Card with Trusted Clients Social Proof */}
            <div className="lg:col-span-5 relative rounded-[20px] bg-gradient-to-b from-[#F25C05] to-[#FF5E00]/85 text-white p-6 sm:p-8 min-h-[310px] sm:h-[348px] lg:h-[364px] overflow-hidden flex flex-col justify-between gap-5 shadow-md group">
              <div className="relative z-10 flex flex-col gap-6">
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

                <div className="flex flex-col gap-1.5 max-w-[310px]">
                  <h3 className="font-display text-[26px] sm:text-[32px] leading-[30px] sm:leading-[34px] tracking-[-0.02em] text-white">
                    On-Time Deliveries
                  </h3>
                  <p className="text-[14.5px] leading-[21px] text-white/88">
                    Weekly sailings and flights keep your stock arriving right on
                    schedule.
                  </p>
                </div>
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
                className="pointer-events-none select-none absolute -right-5 -bottom-6 text-white/15"
              >
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>

              {/* Overlapping Client Avatars + Trusted Count */}
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex items-center">
                  <img
                    src={trustedClient1}
                    alt="Nexport client"
                    className="size-[46px] sm:size-[50px] rounded-full object-cover object-top border border-white shrink-0"
                  />
                  <img
                    src={trustedClient2}
                    alt="Nexport client"
                    className="size-[46px] sm:size-[50px] rounded-full object-cover object-top border border-white -ml-[16px] shrink-0"
                  />
                  <img
                    src={trustedClient3}
                    alt="Nexport client"
                    className="size-[46px] sm:size-[50px] rounded-full object-cover object-top border border-white -ml-[16px] shrink-0"
                  />
                </div>

                <div className="flex flex-col">
                  <p className="font-display text-[19px] sm:text-[20px] leading-[22px] tracking-[-0.02em] text-white">
                    Trusted by 500+
                  </p>
                  <p className="text-[14.5px] leading-[20px] text-white/90">
                    Shipping Clients
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Worldwide Routes Sunset Freight Highway + Plane */}
            <div className="lg:col-span-7 relative rounded-[20px] overflow-hidden min-h-[300px] sm:h-[348px] lg:h-[364px] bg-[#141414] flex flex-col justify-end group">
              <img
                src={whyChooseRoutes}
                alt="Freight truck, shipping containers, and cargo aircraft along sunset trade corridor"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 via-35% to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-1.5 max-w-[440px]">
                <h3 className="font-display text-[24px] sm:text-[27px] leading-[30px] sm:leading-[32px] tracking-[-0.02em] text-white">
                  Worldwide Routes
                </h3>
                <p className="text-[14.5px] leading-[21px] text-white/85">
                  Direct sea and air routes connecting major ports across Asia,
                  Europe, the Americas, and Oceania.
                </p>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Card 3: Sunset Ocean Container Vessel Showcase */}
            <div className="md:col-span-4 rounded-[20px] overflow-hidden h-[290px] sm:h-[320px] lg:h-[332px] relative bg-[#F5F5F5] group">
              <img
                src={whyChooseShip}
                alt="Loaded container vessel sailing across sunlit ocean horizon"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Card 4: Warm Brand-Tinted Surface Card */}
            <div className="md:col-span-4 relative overflow-hidden rounded-[20px] p-6 sm:p-8 h-[290px] sm:h-[320px] lg:h-[332px] bg-gradient-to-br from-[#FFF4EC] via-[#FFF0E5] to-[#FFE7D6] border border-[#F25C05]/18 flex flex-col justify-between gap-4">
              <div className="relative z-10">
                <span className="size-[42px] rounded-[12px] bg-white text-[#F25C05] flex items-center justify-center shadow-xs">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                  </svg>
                </span>
              </div>

              {/* Subtle Cropped Sync Watermark */}
              <svg
                width="168"
                height="168"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-5 -top-4 text-[#F25C05]/[0.08]"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>

              <div className="relative z-10 flex flex-col gap-1.5 max-w-[306px]">
                <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                  Clear Status Updates
                </h3>
                <p className="text-[14px] leading-[20px] text-[#454545]">
                  Follow port stops and delivery alerts directly from your
                  coordinator.
                </p>
              </div>
            </div>

            {/* Card 5: Sunset Warehouse Dock + Clean Bottom Text Scrim */}
            <div className="md:col-span-4 relative rounded-[20px] overflow-hidden h-[290px] sm:h-[320px] lg:h-[332px] bg-[#141414] text-white p-6 sm:p-8 flex flex-col justify-between gap-4 group">
              <img
                src={whyChooseDock}
                alt="Freight warehouse loading bay and delivery truck at warm sunset"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#141414] via-[#141414]/72 via-50% to-transparent"
              />

              <div className="relative z-10">
                <span className="size-[38px] rounded-[10px] bg-white/95 text-[#F25C05] flex items-center justify-center shadow-xs">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                    <path d="M7 7h.01" />
                  </svg>
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-1.5 drop-shadow-xs">
                <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-white">
                  Transparent Pricing
                </h3>
                <p className="text-[14px] leading-[20px] text-white/95">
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
