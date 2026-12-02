import { type ReactNode } from 'react';
import { SectionBadge } from '../ui/SectionBadge';

interface PageHeroProps {
  badge: string;
  title: ReactNode;
  description: string;
  action?: ReactNode;
}

export function PageHero({ badge, title, description, action }: PageHeroProps) {
  return (
    <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pt-[48px] sm:pt-[64px] pb-[40px] border-b border-[#141414]/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="flex flex-col items-start gap-[20px]">
          <SectionBadge label={badge} />
          <h1 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414]">
            {title}
          </h1>
        </div>

        <div className="flex flex-col items-start gap-5 max-w-[420px] lg:pb-1">
          <p className="text-[16px] leading-[24px] text-[#454545]">{description}</p>
          {action}
        </div>
      </div>
    </section>
  );
}
