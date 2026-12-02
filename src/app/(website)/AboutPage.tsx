import aboutCoordinator from '../../assets/about-coordinator.png';
import whyChooseRoutes from '../../assets/why-choose-routes.png';
import { PageLayout } from '../../components/layout/PageLayout';
import { LogoCarousel } from '../../components/shared/LogoCarousel';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { useAppDispatch } from '../../redux/hooks';
import { setQuoteOpen } from '../../redux/slices/cargoSlice';

const OPERATING_COMMITMENTS = [
  {
    number: '01',
    title: 'Single Point of Contact',
    description:
      'One coordinator handles your booking, port clearance, and local truck dispatch so shipment updates never get lost between handoffs.',
  },
  {
    number: '02',
    title: 'Pre-Arrival Customs Prep',
    description:
      'We verify commercial invoices, packing lists, and duty estimates ahead of arrival so containers release as soon as ships dock.',
  },
  {
    number: '03',
    title: 'Clear Rate Breakdown',
    description:
      'Ocean, air, customs filing, and port-to-door delivery fees are itemized upfront before your stock leaves the warehouse.',
  },
];

export function AboutPage() {
  const dispatch = useAppDispatch();

  return (
    <PageLayout>
      <PageHero
        badge="ABOUT US"
        title={
          <>
            Global Shipping,
            <br />
            Handled End to End
          </>
        }
        description="Nexport moves commercial cargo across sea, air, and road lanes with direct coordinator updates at every port stop."
        action={
          <ActionButton
            label="Get a Quote"
            onClick={() => dispatch(setQuoteOpen(true))}
          />
        }
      />

      {/* Editorial Photography Diptych */}
      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pt-[48px] pb-[72px] lg:pb-[96px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 h-[280px] sm:h-[380px] lg:h-[440px] rounded-[20px] overflow-hidden">
            <img
              src={whyChooseRoutes}
              alt="Cargo truck, stacked freight containers, and cargo aircraft at sunset corridor"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-4 h-[300px] sm:h-[380px] lg:h-[440px] rounded-[20px] overflow-hidden">
            <img
              src={aboutCoordinator}
              alt="Nexport freight coordinator checking port arrival schedule on tablet"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Hairline Operations Ledger */}
      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pb-[72px] lg:pb-[96px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-[20px]">
            <h2 className="font-display text-[36px] leading-[42px] sm:text-[44px] sm:leading-[50px] tracking-[-0.02em] text-[#141414]">
              Built For Steady,
              <br />
              Accountable Freight
            </h2>
            <p className="text-[16px] leading-[24px] text-[#454545] max-w-[390px]">
              From factory pickup to customs clearance and final warehouse
              unloading, our port teams coordinate every leg directly.
            </p>
            <div className="pt-1">
              <ActionButton label="Explore Services" to="/services" />
            </div>
          </div>

          <ol className="lg:col-span-7 border-t border-[#141414]/10">
            {OPERATING_COMMITMENTS.map((item) => (
              <li
                key={item.number}
                className="py-7 sm:py-8 border-b border-[#141414]/10 flex items-start gap-6 sm:gap-9"
              >
                <span className="font-display text-[32px] sm:text-[36px] leading-none tracking-[-0.02em] text-[#F25C05] tabular-nums w-[48px] shrink-0 pt-0.5">
                  {item.number}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[24px] text-[#454545] max-w-[520px]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LogoCarousel />
    </PageLayout>
  );
}
