import starFillSvg from '../../assets/star-fill.svg';

interface StarRatingProps {
  count?: number;
  label?: string;
  className?: string;
}

export function StarRating({
  count = 5,
  label = '5 out of 5 stars',
  className = '',
}: StarRatingProps) {
  return (
    <div
      aria-label={label}
      className={`inline-flex items-center gap-1 shrink-0 ${className}`.trim()}
    >
      {Array.from({ length: count }).map((_, index) => (
        <img
          key={index}
          src={starFillSvg}
          alt=""
          width={14}
          height={14}
          className="size-[14px]"
        />
      ))}
    </div>
  );
}
