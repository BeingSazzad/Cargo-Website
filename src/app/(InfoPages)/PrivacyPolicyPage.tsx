import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you request a shipping rate, book a shipment, or subscribe to Nexport updates, we collect your name, work contact email, phone number, pickup/destination ports, and cargo packing details solely to handle your inquiry and freight bookings.',
  },
  {
    title: '2. How Shipping Data Is Used',
    body: 'Your contact and shipment information is used to prepare sea, air, or truck freight quotes, complete export/import customs filings at port authorities, share milestone alerts with your team, and resolve delivery requests.',
  },
  {
    title: '3. Sharing With Carriers & Customs Authorities',
    body: 'We share only the required cargo manifest, consignee details, and invoice data with ocean carriers, airlines, port warehouse operators, and customs agencies necessary to move and clear your shipment legally.',
  },
  {
    title: '4. Data Retention & Inquiries',
    body: 'Shipping manifests and commercial customs records are kept only for legal trade compliance durations. Contact your assigned Nexport coordinator if you wish to update or remove submitted inquiry records.',
  },
];

export function PrivacyPolicyPage() {
  return (
    <PageLayout showPreFooter={false}>
      <PageHero
        badge="LEGAL INFORMATION"
        title="Privacy Policy"
        description="Effective July 1, 2026. How Nexport collects and protects shipper contact and cargo manifest records."
      />

      <section className="w-full max-w-[920px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] pb-[96px]">
        <div className="divide-y divide-[#141414]/10 border-b border-[#141414]/10">
          {POLICY_SECTIONS.map((section) => (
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
