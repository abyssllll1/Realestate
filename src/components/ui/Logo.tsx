interface LogoProps {
  onClick?: () => void;
  className?: string;
  /** Hide the wordmark and show only the glyph (used in tight spaces). */
  compact?: boolean;
}

export default function Logo({ onClick, className = '', compact = false }: LogoProps) {
  const Element = onClick ? 'button' : 'div';

  return (
    <Element
      {...(onClick ? { onClick, type: 'button' as const, 'aria-label': 'EstateElite, go to home' } : {})}
      className={`group flex items-center gap-2.5 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Eight-point tile star with a doorway cut into it */}
      <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
        <g className="origin-center transition-transform duration-500 ease-out-soft group-hover:rotate-45">
          <path d="M7 7h26v26H7z" className="fill-cobalt dark:fill-tile" />
          <path d="M20 1.600 38.400 20 20 38.400 1.600 20z" fill="#2fb5b8" />
          <path d="M12.400 9.200 20 1.600l7.600 5.400H33v5.400L38.400 20 33 27.600V33h-5.400L20 38.400 12.400 33H7v-5.400L1.600 20 7 12.400V7h5.400z" className="fill-cobalt dark:fill-tile" />
        </g>
        <path d="M13 29V19q0-5 7-9.500 7 4.500 7 9.500v10z" fill="#fff" />
        <path d="M17 29v-8q0-2.500 3-4.500 3 2 3 4.500v8z" className="fill-cobalt dark:fill-tile" />
      </svg>
      {!compact && (
        <span className="font-display text-[1.45rem] font-bold leading-none tracking-tight text-on-surface">
          EstateElite
        </span>
      )}
    </Element>
  );
}
