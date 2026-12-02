import { type ReactNode } from 'react';
import { SectionBadge } from './SectionBadge';

interface SectionHeaderProps {
  badge: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children?: ReactNode;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = 'left',
  className = '',
  titleClassName = '',
  descriptionClassName = '',
  children,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col ${
        isCentered ? 'items-center text-center' : 'items-start'
      } gap-[20px] ${className}`.trim()}
    >
      <SectionBadge label={badge} centered={isCentered} />
      <h2
        className={`font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414] ${titleClassName}`.trim()}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-[16px] leading-[24px] text-[#454545] ${descriptionClassName}`.trim()}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
