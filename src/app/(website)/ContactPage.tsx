import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { SHIPPING_HUBS } from '../../Mockdata';

const FREIGHT_MODES = [
  'Sea Freight',
  'Air Cargo',
  'Port-to-Door Trucking',
  'Warehouse & Customs',
] as const;

export function ContactPage() {
  const [selectedMode, setSelectedMode] = useState<string>(FREIGHT_MODES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setOrigin('');
    setDestination('');
    setDetails('');
  };

  return (
    <PageLayout showPreFooter={false}>
      <PageHero
        badge="CONTACT US"
        title={
          <>
            Request Your
            <br />
            Shipping Rate
          </>
        }
        description="Share your pickup city, destination port, and cargo load to receive sailing schedules and clear shipping costs."
      />

      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] lg:py-[88px] pb-[96px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Direct Desk Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="border-b border-[#141414]/10 pb-8 flex flex-col gap-2">
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                Direct Dispatch Desk
              </span>
              <a
                href="tel:+6561234567"
                className="font-display text-[32px] leading-[38px] tracking-[-0.02em] text-[#141414] hover:text-[#F25C05] transition-colors w-fit"
              >
                +65 6123 4567
              </a>
              <p className="text-[15px] leading-[24px] text-[#454545]">
                Speak directly with our dispatch team for urgent cargo routes or
                container space checks.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                  Active Port Hubs
                </span>
                <Link
                  to="/coverage"
                  className="text-[13.5px] font-medium text-[#F25C05] hover:underline"
                >
                  View Map →
                </Link>
              </div>

              <ul className="divide-y divide-[#141414]/10 border-y border-[#141414]/10">
                {SHIPPING_HUBS.slice(0, 5).map((hub) => (
                  <li
                    key={hub.id}
                    className="py-3.5 flex items-center justify-between gap-4 text-[14.5px]"
                  >
                    <span className="font-semibold text-[#141414]">
                      {hub.city}
                    </span>
                    <span className="text-[#6F6F6F] text-right">
                      {hub.hubName}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Quote Request Form */}
          <div className="lg:col-span-7 bg-[#F5F5F5] rounded-[24px] p-6 sm:p-10 border border-[#141414]/8">
            {submitted ? (
              <div className="bg-white rounded-[20px] p-8 sm:p-10 flex flex-col items-start gap-4 border border-[#141414]/8">
                <span className="font-display text-[14px] uppercase tracking-[0.08em] text-[#F25C05]">
                  Request Received
                </span>
                <h2 className="font-display text-[32px] leading-[38px] text-[#141414]">
                  Quote details recorded
                </h2>
                <p className="text-[15.5px] leading-[24px] text-[#454545] max-w-[460px]">
                  Thank you{name ? `, ${name}` : ''}. Your {selectedMode} note
                  from {origin || 'origin'} to {destination || 'destination'} is
                  ready for coordinator review.
                </p>
                <div className="pt-2">
                  <ActionButton
                    label="Send Another Request"
                    onClick={resetForm}
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <h2 className="font-display text-[28px] leading-[34px] tracking-[-0.02em] text-[#141414]">
                    Share Your Route &amp; Load
                  </h2>
                  <p className="text-[15px] leading-[22px] text-[#454545] mt-1">
                    Tell us pickup city, destination port, and approximate
                    cargo size.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {FREIGHT_MODES.map((mode) => {
                    const active = selectedMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedMode(mode)}
                        className={`px-3.5 py-2 rounded-[8px] text-[13.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F25C05] text-white'
                            : 'bg-white border border-[#141414]/12 text-[#141414] hover:border-[#F25C05]/50'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13.5px] font-medium text-[#141414] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Tan"
                      className="w-full rounded-[12px] bg-white border border-[#141414]/15 px-4 py-3 text-[14.5px] focus:outline-none focus:border-[#F25C05]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13.5px] font-medium text-[#141414] mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-[12px] bg-white border border-[#141414]/15 px-4 py-3 text-[14.5px] focus:outline-none focus:border-[#F25C05]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-origin"
                      className="block text-[13.5px] font-medium text-[#141414] mb-1.5"
                    >
                      Pickup City / Port
                    </label>
                    <input
                      id="contact-origin"
                      type="text"
                      required
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="Singapore"
                      className="w-full rounded-[12px] bg-white border border-[#141414]/15 px-4 py-3 text-[14.5px] focus:outline-none focus:border-[#F25C05]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="block text-[13.5px] font-medium text-[#141414] mb-1.5"
                    >
                      Destination City / Port
                    </label>
                    <input
                      id="contact-destination"
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="London Gateway"
                      className="w-full rounded-[12px] bg-white border border-[#141414]/15 px-4 py-3 text-[14.5px] focus:outline-none focus:border-[#F25C05]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-[13.5px] font-medium text-[#141414] mb-1.5"
                  >
                    Cargo Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Weight in kg, pallet count, or 20ft / 40ft container requirements..."
                    className="w-full rounded-[12px] bg-white border border-[#141414]/15 px-4 py-3 text-[14.5px] focus:outline-none focus:border-[#F25C05]"
                  />
                </div>

                <div className="pt-1">
                  <ActionButton label="Send Inquiry" type="submit" />
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
