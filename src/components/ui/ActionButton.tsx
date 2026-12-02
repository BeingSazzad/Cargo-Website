import { Link } from 'react-router-dom';

interface ActionButtonProps {
  label: string;
  href?: string;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export function ActionButton({
  label,
  href,
  to,
  onClick,
  type = 'button',
  className = '',
}: ActionButtonProps) {
  const baseClasses =
    `group/btn inline-flex items-center gap-[14px] p-[5px] pr-[22px] rounded-[8px] ` +
    `bg-white border border-[#141414]/15 text-[#141414] ` +
    `hover:bg-[#F25C05] hover:border-[#F25C05] hover:text-white ` +
    `transition-all duration-200 cursor-pointer select-none shadow-2xs ${className}`;

  const innerContent = (
    <>
      <span
        className="size-[36px] rounded-[6px] bg-[#F25C05] text-white group-hover/btn:bg-white group-hover/btn:text-[#F25C05] flex items-center justify-center shrink-0 transition-colors duration-200"
        aria-hidden="true"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-200 group-hover/btn:rotate-45"
        >
          <path d="M4.5 11.5L11.5 4.5" />
          <path d="M5.5 4.5H11.5V10.5" />
        </svg>
      </span>
      <span className="font-sans font-medium text-[15px] leading-none whitespace-nowrap">
        {label}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {innerContent}
    </button>
  );
}
