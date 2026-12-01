import starFillSvg from '../assets/star-fill.svg';
import testimonialSlide1 from '../assets/testimonial-slide-1.jpg';
import { TESTIMONIALS, type TestimonialItem } from '../data/cargoData';
import { SectionBadge } from './SectionBadge';

function ReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex-1 bg-white rounded-[20px] p-6 border border-[#141414]/6 shadow-[0_6px_24px_-6px_rgba(20,20,20,0.06)] hover:border-[#F25C05]/35 hover:shadow-[0_12px_28px_-8px_rgba(242,92,5,0.12)] transition-all duration-200 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-4">
        {/* Crisp Curved Double-Quote Icon in Brand Orange */}
        <svg
          width="28"
          height="22"
          viewBox="0 0 30 23"
          fill="none"
          aria-hidden="true"
          className="text-[#F25C05] shrink-0"
        >
          <path
            d="M2.2 21.5C7.6 21 12.8 16.5 12.8 8.8C12.8 4.4 9.8 1.5 6.6 1.5C3.4 1.5 1 4 1 7.2C1 10.2 3.3 12.4 6.1 12.4C6.7 12.4 7.3 12.3 7.8 12.1C7.5 15.8 5.2 18.6 2 20.2C1.5 20.5 1.6 21.5 2.2 21.5ZM17.6 21.5C23 21 28.2 16.5 28.2 8.8C28.2 4.4 25.2 1.5 22 1.5C18.8 1.5 16.4 4 16.4 7.2C16.4 10.2 18.7 12.4 21.5 12.4C22.1 12.4 22.7 12.3 23.2 12.1C22.9 15.8 20.6 18.6 17.4 20.2C16.9 20.5 17 21.5 17.6 21.5Z"
            fill="currentColor"
          />
        </svg>

        <blockquote className="text-[15.5px] leading-[24px] text-[#454545]">
          {item.quote}
        </blockquote>
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#141414]/8">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={item.avatar}
            alt={item.name}
            width={42}
            height={42}
            className="size-[42px] rounded-full object-cover shrink-0 border border-[#141414]/10 shadow-2xs"
          />

          <div className="min-w-0">
            <p className="font-display text-[17px] leading-tight tracking-[-0.01em] text-[#141414] truncate">
              {item.name}
            </p>
            <p className="text-[13px] leading-snug text-[#6F6F6F] truncate">
              {item.role}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 bg-[#F5F5F5] border border-[#141414]/8 rounded-full px-3 py-1 text-[13px] font-semibold text-[#141414] shrink-0">
          <img
            src={starFillSvg}
            alt=""
            width={13}
            height={13}
            className="size-[13px]"
          />
          {item.rating}
        </span>
      </div>
    </article>
  );
}

export function TestimonialSection() {
  const leftReviews = TESTIMONIALS.slice(0, 2);
  const rightReviews = TESTIMONIALS.slice(2, 4);

  return (
    <section
      id="testimonial"
      className="w-full bg-[#F6F5F3] border-y border-[#141414]/5 py-[76px] lg:py-[104px]"
    >
      <div className="max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 flex flex-col gap-[40px] lg:gap-[48px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-[18px]">
          <SectionBadge label="TESTIMONIAL" centered />
          <h2 className="font-display text-[44px] sm:text-[54px] lg:text-[64px] leading-none tracking-[-0.02em] text-[#141414]">
            What Customers Say
          </h2>
        </div>

        {/* 3-Column Bento Grid: 2 Reviews Left | Tall Focal Card Center | 2 Reviews Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
            {leftReviews.map((item) => (
              <ReviewCard key={item.id} item={item} />
            ))}
          </div>

            {/* Center Focal Card Wrapper */}
          <div className="lg:col-span-4 relative rounded-[24px] overflow-hidden min-h-[420px] lg:min-h-full bg-[#F25C05] shadow-lg group">
            <img
              src={testimonialSlide1}
              alt="Courier handing a boxed shipment to a business client"
              className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
            />

            {/* Brand Orange Top Edge Tint + Deep Charcoal Bottom Rating Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F25C05]/25 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#141414] via-[#141414]/88 to-transparent"
            />

            {/* Bottom Rating Summary */}
            <div className="absolute inset-x-6 bottom-6 z-10 flex items-center gap-4">
              <div className="size-[46px] rounded-[12px] bg-[#F25C05] text-white flex items-center justify-center shrink-0 shadow-md">
                <img
                  src={starFillSvg}
                  alt=""
                  width={22}
                  height={22}
                  className="size-[22px] brightness-0 invert"
                />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[32px] leading-none text-white">
                    4.8/5
                  </span>
                  <span className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/75">
                    Client Rating
                  </span>
                </div>

                <div
                  className="flex items-center gap-1"
                  aria-label="Rated 4.8 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <img
                      key={star}
                      src={starFillSvg}
                      alt=""
                      width={14}
                      height={14}
                      className="size-[14px]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
            {rightReviews.map((item) => (
              <ReviewCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
