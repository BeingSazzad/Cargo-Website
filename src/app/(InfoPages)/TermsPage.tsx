import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';

const TERMS_SECTIONS = [
  {
    title: '1. Freight Quotes & Booking Confirmation',
    body: 'Rate quotes are calculated from declared cargo weight, carton volume, container type, and chosen sea, air, or truck lane. Quotes remain subject to carrier space confirmation and port tariff schedules at booking time.',
  },
  {
    title: '2. Shipper Packaging & Documentation',
    body: 'Shippers are responsible for accurate commercial invoices, packing lists, weight declarations, and compliant export packaging. Undeclared hazardous items or inaccurate cargo weights may delay port clearance.',
  },
  {
    title: '3. Transit Windows & Port Schedules',
    body: 'Estimated sailing and flight transit times reflect normal scheduled carrier rotations. Weather disruptions, vessel port congestion, or customs inspections can alter final delivery dates, with coordinator updates provided promptly.',
  },
  {
    title: '4. Cargo Insurance & Liability',
    body: 'Standard carrier liability limits apply unless comprehensive cargo coverage is requested prior to dispatch. Optional full-value protection can be added directly when confirming your booking.',
  },
];

export function TermsPage() {
  return (
    <PageLayout showPreFooter={false}>
      <PageHero
        badge="LEGAL INFORMATION"
        title="Terms & Conditions"
        description="Effective July 1, 2026. Standard shipping terms covering freight quotes, customs paperwork, schedules, and liability."
      />

      <section className="w-full max-w-[920px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] pb-[96px]">
        <div className="divide-y divide-[#141414]/10 border-b border-[#141414]/10">
          {TERMS_SECTIONS.map((section) => (
            <article key={section.title} className="py-8 flex flex-col gap-3">
              <h2 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                {section.title}
              </h2>
              <p className="text-[16px] leading-[26px] text-[#454545]">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
