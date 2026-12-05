import { useId } from 'react';

interface MonogramProps {
  className?: string;
  variant?: 'color' | 'white';
}

/**
 * 04 Monogram (Standalone) — faithful inline SVG recreation of the Mastertech rounded "M"
 * from the Brand Identity Board. Never distort aspect ratio (viewBox 64x52).
 */
export function MastertechMonogram({ className = 'h-8 w-auto', variant = 'color' }: MonogramProps) {
  const uid = useId().replace(/:/g, '');
  const greenGradId = `mt-green-${uid}`;
  const redGradId = `mt-red-${uid}`;

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {variant === 'color' && (
        <defs>
          <linearGradient id={greenGradId} x1="6" y1="4" x2="58" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#43B020" />
            <stop offset="55%" stopColor="#0B6E1F" />
            <stop offset="100%" stopColor="#064C14" />
          </linearGradient>
          <linearGradient id={redGradId} x1="6" y1="24" x2="58" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E61C24" />
            <stop offset="100%" stopColor="#B0080F" />
          </linearGradient>
        </defs>
      )}
      {/* Upper green V chevron */}
      <path
        d="M5 12.2C5 6.4 11.8 3.2 16.2 7.1L32 21.1L47.8 7.1C52.2 3.2 59 6.4 59 12.2V15.4C59 17.9 57.9 20.2 56 21.9L36 39.2C33.7 41.2 30.3 41.2 28 39.2L8 21.9C6.1 20.2 5 17.9 5 15.4V12.2Z"
        fill={variant === 'white' ? '#FFFFFF' : `url(#${greenGradId})`}
      />
      {/* Left angled red leg */}
      <path
        d="M5 27.6C5 25.7 7.3 24.7 8.8 25.9L18.4 34.4C19.9 35.8 20.8 37.7 20.8 39.8V42.4C20.8 46.6 17.4 50 13.2 50C8.7 50 5 46.3 5 41.8V27.6Z"
        fill={variant === 'white' ? '#FFFFFF' : `url(#${redGradId})`}
      />
      {/* Right angled red leg */}
      <path
        d="M59 27.6C59 25.7 56.7 24.7 55.2 25.9L45.6 34.4C44.1 35.8 43.2 37.7 43.2 39.8V42.4C43.2 46.6 46.6 50 50.8 50C55.3 50 59 46.3 59 41.8V27.6Z"
        fill={variant === 'white' ? '#FFFFFF' : `url(#${redGradId})`}
      />
    </svg>
  );
}

interface WordmarkProps {
  className?: string;
  tone?: 'color' | 'white';
}

/**
 * 01 Clean Wordmark — "Master" in brand-red + "tech" in brand-green (or all-white on green hero).
 */
export function MastertechWordmark({ className = 'text-2xl', tone = 'color' }: WordmarkProps) {
  return (
    <span
      className={`font-display font-bold tracking-[-0.03em] leading-none select-none inline-flex items-baseline whitespace-nowrap ${className}`}
    >
      <span className={tone === 'white' ? 'text-white' : 'text-brand-red'}>Master</span>
      <span className={tone === 'white' ? 'text-white' : 'text-brand-green'}>tech</span>
    </span>
  );
}

/**
 * 02 Icon + Wordmark (Horizontal) — desktop header lockup matching Brand Identity Board.
 */
export function MastertechHorizontalLogo({
  tone = 'color',
  compact = false,
}: {
  tone?: 'color' | 'white';
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <MastertechMonogram
        className={compact ? 'h-6 w-auto' : 'h-7 w-auto'}
        variant={tone === 'white' ? 'white' : 'color'}
      />
      <span
        aria-hidden="true"
        className={`h-6 w-px ${tone === 'white' ? 'bg-white/40' : 'bg-brand-green/40'}`}
      />
      <MastertechWordmark
        tone={tone}
        className={compact ? 'text-xl' : 'text-[1.45rem]'}
      />
    </span>
  );
}

/**
 * 05 Badge Lockup (E-commerce Use) — circular badge with green-to-red ring, M monogram,
 * Mastertech wordmark, and lower gradient segment with shopping cart icon for footer use.
 */
export function MastertechBadgeLogo({ className = 'w-28 h-28' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ringGrad = `mt-badge-ring-${uid}`;
  const bottomGrad = `mt-badge-bottom-${uid}`;
  const clipId = `mt-badge-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Mastertech Official Store Badge"
    >
      <defs>
        <linearGradient id={ringGrad} x1="20" y1="15" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B6E1F" />
          <stop offset="52%" stopColor="#0B6E1F" />
          <stop offset="100%" stopColor="#CC0A12" />
        </linearGradient>
        <linearGradient id={bottomGrad} x1="20" y1="115" x2="140" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#43B020" />
          <stop offset="48%" stopColor="#0B6E1F" />
          <stop offset="100%" stopColor="#CC0A12" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="80" cy="80" r="68" />
        </clipPath>
      </defs>

      {/* Outer white badge & gradient ring */}
      <circle cx="80" cy="80" r="76" fill="#FFFFFF" stroke={`url(#${ringGrad})`} strokeWidth="5" />

      {/* Lower curved gradient segment with cart icon */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="8" y="108" width="144" height="52" fill={`url(#${bottomGrad})`} />
        {/* White shopping cart icon */}
        <path
          d="M66 121H71.2L74.4 136.2C74.6 137.2 75.5 137.9 76.5 137.9H89.5C90.5 137.9 91.3 137.2 91.5 136.3L94 125.5H73"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="77" cy="142.2" r="2.1" fill="#FFFFFF" />
        <circle cx="89" cy="142.2" r="2.1" fill="#FFFFFF" />
      </g>

      {/* Centered M monogram inside badge */}
      <g transform="translate(53, 24) scale(0.84)">
        <path
          d="M5 12.2C5 6.4 11.8 3.2 16.2 7.1L32 21.1L47.8 7.1C52.2 3.2 59 6.4 59 12.2V15.4C59 17.9 57.9 20.2 56 21.9L36 39.2C33.7 41.2 30.3 41.2 28 39.2L8 21.9C6.1 20.2 5 17.9 5 15.4V12.2Z"
          fill="#0B6E1F"
        />
        <path
          d="M5 27.6C5 25.7 7.3 24.7 8.8 25.9L18.4 34.4C19.9 35.8 20.8 37.7 20.8 39.8V42.4C20.8 46.6 17.4 50 13.2 50C8.7 50 5 46.3 5 41.8V27.6Z"
          fill="#CC0A12"
        />
        <path
          d="M59 27.6C59 25.7 56.7 24.7 55.2 25.9L45.6 34.4C44.1 35.8 43.2 37.7 43.2 39.8V42.4C43.2 46.6 46.6 50 50.8 50C55.3 50 59 46.3 59 41.8V27.6Z"
          fill="#CC0A12"
        />
      </g>

      {/* Mastertech Wordmark inside badge */}
      <text
        x="80"
        y="93"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="20.5"
        letterSpacing="-0.5"
      >
        <tspan fill="#CC0A12">Master</tspan>
        <tspan fill="#0B6E1F">tech</tspan>
      </text>
    </svg>
  );
}
