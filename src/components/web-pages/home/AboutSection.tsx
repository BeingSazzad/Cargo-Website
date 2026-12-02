import aboutAvatar1 from '../../../assets/about-avatar-1.png';
import aboutAvatar2 from '../../../assets/about-avatar-2.png';
import aboutCoordinator from '../../../assets/about-coordinator.png';
import aboutPlusBadgeSvg from '../../../assets/about-plus-badge.svg';
import aboutPortTruck from '../../../assets/about-port-truck.jpg';
import iconSupplyChainSvg from '../../../assets/icon-supply-chain.svg';
import { ActionButton } from '../../ui/ActionButton';
import { SectionBadge } from '../../ui/SectionBadge';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pt-[72px] lg:pt-[100px] pb-[50px]"
    >
      <div className="flex flex-col gap-[20px]">
        {/* Top Row: Badge + Section Heading */}
        <div className="flex flex-col lg:flex-row items-start gap-[20px]">
          <div className="w-full lg:w-[711.11px] shrink-0">
            <SectionBadge label="ABOUT US" />
          </div>
          <div className="w-full lg:w-[620px]">
            <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414]">
              Global Shipping,
              <br />
              Handled End to End
            </h2>
          </div>
        </div>

        {/* Bottom Row: Port Truck + Supply Chain Card + Avatars + Coordinator */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-[32px] lg:gap-[20px] pt-[12px] lg:pt-0">
          {/* Left Pair */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-[28px] xl:gap-[50px] lg:w-[727.27px] shrink-0">
            <div className="w-full sm:w-[387.02px] h-[260px] sm:h-[320px] rounded-[20px] overflow-hidden shrink-0">
              <img
                src={aboutPortTruck}
                alt="Shipping containers and freight truck at commercial port"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between gap-[20px] sm:pb-1">
              <div className="flex flex-col items-start gap-[12px]">
                <div className="bg-[#F25C05] p-[12.5px] rounded-[5px] inline-flex items-center justify-center">
                  <img
                    src={iconSupplyChainSvg}
                    alt=""
                    width={25}
                    height={25}
                    className="size-[25px]"
                  />
                </div>

                <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                  Full Shipping
                  <br />
                  &amp; Customs Care
                </h3>

                <p className="text-[16px] leading-[24px] text-[#454545] max-w-[285px]">
                  We handle booking, customs clearance, and truck delivery to
                  your warehouse.
                </p>
              </div>

              <div>
                <ActionButton label="See Services" href="#services" />
              </div>
            </div>
          </div>

          {/* Right Pair */}
          <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-[24px]">
            <div className="flex flex-col gap-[20px] max-w-[281.45px]">
              <div className="flex items-center">
                <img
                  src={aboutAvatar1}
                  alt="Team specialist"
                  className="size-[45.03px] rounded-full object-cover border-2 border-white shrink-0"
                />
                <img
                  src={aboutAvatar2}
                  alt="Operations director"
                  className="size-[45.03px] rounded-full object-cover border-2 border-white -ml-[15px] shrink-0"
                />
                <div className="-ml-[10px] shrink-0">
                  <img
                    src={aboutPlusBadgeSvg}
                    alt="Logistics coordinators"
                    width={46}
                    height={46}
                    className="size-[46px]"
                  />
                </div>
              </div>

              <p className="text-[16px] leading-[24px] text-[#454545] max-w-[270px]">
                One dedicated team follows your shipment from pickup to drop-off.
              </p>
            </div>

            <div className="w-full sm:w-[251.28px] aspect-square rounded-[20px] overflow-hidden shrink-0">
              <img
                src={aboutCoordinator}
                alt="Freight operations coordinator checking cargo schedule on tablet"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
