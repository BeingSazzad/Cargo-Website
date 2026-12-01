interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'lg';
}

export function BrandLogo({ variant = 'dark', size = 'sm' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const isLarge = size === 'lg';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Geometric Freight & Port Chevron Emblem */}
      <svg
        width={isLarge ? 60 : 44}
        height={isLarge ? 60 : 44}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Rounded Shield / Container Base */}
        <rect
          width="48"
          height="48"
          rx="12"
          fill={isLight ? '#F25C05' : '#141414'}
        />
        {/* Stacked Container Bars */}
        <rect
          x="11"
          y="12"
          width="16"
          height="5"
          rx="1.5"
          fill={isLight ? '#FFFFFF' : '#F25C05'}
        />
        <rect
          x="11"
          y="19"
          width="22"
          height="5"
          rx="1.5"
          fill="#FFFFFF"
          fillOpacity={isLight ? '0.92' : '1'}
        />
        {/* Forward Vessel / Arrow Cut */}
        <path
          d="M11 27.5H31.5L37 32L31.5 36.5H11V27.5Z"
          fill={isLight ? '#141414' : '#F25C05'}
        />
        <path
          d="M27 29.8L31.5 32L27 34.2V29.8Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[2px] ${
            isLarge ? 'text-[46px] sm:text-[52px]' : 'text-[34px] sm:text-[38px]'
          } leading-[0.9] ${isLight ? 'text-white' : 'text-[#141414]'}`}
        >
          NEXPORT<span className="text-[#F25C05]">.</span>
        </span>
        <span
          className={`font-sans uppercase font-semibold tracking-[0.26em] ${
            isLarge ? 'text-[11px] mt-1' : 'text-[9px] mt-0.5'
          } ${isLight ? 'text-white/70' : 'text-[#6F6F6F]'}`}
        >
          Global Freight
        </span>
      </span>
    </span>
  );
}
