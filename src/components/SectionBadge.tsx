interface SectionBadgeProps {
  label: string;
  centered?: boolean;
}

export function SectionBadge({ label, centered = false }: SectionBadgeProps) {
  return (
    <div className={centered ? 'flex justify-center' : 'inline-flex'}>
      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border border-[#141414]/15 bg-white shadow-2xs">
        {/* 3D Cargo Box Icon in Nexport Orange */}
        <svg
          width="15"
          height="16"
          viewBox="0 0 16 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M8 1L14.5 4.6V11.9L8 15.5L1.5 11.9V4.6L8 1Z"
            fill="#F25C05"
          />
          <path
            d="M8 1L14.5 4.6L8 8.2L1.5 4.6L8 1Z"
            fill="#FF8338"
          />
          <path
            d="M8 8.2L14.5 4.6V11.9L8 15.5V8.2Z"
            fill="#D94E00"
          />
          <path
            d="M4.75 2.8L11.25 6.4V9.3L9.8 8.5V7.2L3.3 3.6L4.75 2.8Z"
            fill="white"
            fillOpacity="0.9"
          />
        </svg>

        <span className="font-sans font-semibold text-[12.5px] leading-none tracking-[0.08em] uppercase text-[#141414]">
          {label}
        </span>
      </span>
    </div>
  );
}
