import { useEffect, useState } from 'react';

interface ProductVisualProps {
  /** Path under /public/products/<slug>/... — automatically rendered if real photo exists */
  src?: string;
  /** Optional bundled official poster path */
  posterSrc?: string;
  alt: string;
  productName: string;
  variantLabel?: string;
  fallbackKind: 'insect-plugin' | 'insect-standing' | 'bulb-color' | 'poster';
  swatchHex?: string;
  secondarySwatchHex?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Resilient product media renderer:
 * 1. Tries loading the real photo at `src` (e.g. /products/<slug>/...).
 *    Drop real photos into /public/products/<slug>/ and they appear with zero code changes.
 * 2. If `fallbackKind === 'poster'` and `posterSrc` is provided, renders the official product poster.
 * 3. Otherwise renders a clean, poster-accurate studio illustration reflecting the exact variant
 *    (Plug-in UV Insect Killer, Black Standing Cage Lamp, or color-tinted SMD LED Bulb).
 */
export function ProductVisual({
  src,
  posterSrc,
  alt,
  productName,
  variantLabel,
  fallbackKind,
  swatchHex = '#F4F6F8',
  secondarySwatchHex,
  className = '',
  compact = false,
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  useEffect(() => {
    setPosterFailed(false);
  }, [posterSrc]);

  // Show real dropped-in product image if available (and not a poster slot pointing to missing file)
  if (src && !imgFailed && fallbackKind !== 'poster') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-brand-subtle ${className}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain p-3"
        />
      </div>
    );
  }

  // Official poster view
  if (fallbackKind === 'poster' && posterSrc && !posterFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-brand-subtle flex items-center justify-center ${className}`}>
        <img
          src={posterSrc}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setPosterFailed(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  // Studio-styled product illustrations faithful to the official Cheetah posters
  const isWhiteBulb =
    swatchHex.toLowerCase() === '#f4f6f8' || swatchHex.toLowerCase() === '#ffffff';
  const glowColor = isWhiteBulb ? '#DCEAF7' : swatchHex;

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-[#F5F7F5] to-[#ECEFE9] select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Subtle studio floor reflection */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 w-2/5 h-4 rounded-full bg-brand-ink/10 blur-md"
      />

      {fallbackKind === 'insect-plugin' && (
        <svg
          viewBox="0 0 220 260"
          className={compact ? 'h-4/5 w-auto drop-shadow-sm' : 'h-[78%] w-auto drop-shadow-md'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Ambient UV aura */}
          <ellipse cx="110" cy="96" rx="58" ry="68" fill="#3B82F6" fillOpacity="0.16" />
          {/* Top cap (blue) */}
          <rect x="64" y="24" width="92" height="14" rx="6" fill="#1D5ED6" />
          {/* Inner UV tube glow */}
          <rect x="86" y="38" width="48" height="118" rx="14" fill="#60A5FA" />
          <rect x="96" y="42" width="28" height="110" rx="10" fill="#DBEAFE" />
          {/* Inner electric grid horizontal wires */}
          {[48, 60, 72, 84, 96, 108, 120, 132, 144].map((y) => (
            <line key={y} x1="78" y1={y} x2="142" y2={y} stroke="#1E3A8A" strokeWidth="1.6" strokeOpacity="0.65" />
          ))}
          {/* Outer blue protective vertical cage ribs */}
          {[68, 78, 88, 132, 142, 152].map((x) => (
            <rect key={x} x={x - 2.5} y="34" width="5.5" height="124" rx="2.5" fill="#1E66E5" />
          ))}
          {/* White lower housing */}
          <path d="M62 154H158L154 202C153.2 210 146.5 216 138.5 216H81.5C73.5 216 66.8 210 66 202L62 154Z" fill="#FFFFFF" stroke="#D7DDD8" strokeWidth="1.5" />
          {/* Cheetah emblem badge */}
          <circle cx="110" cy="176" r="11" fill="#FDE68A" stroke="#141C16" strokeWidth="1.4" />
          <path d="M106 180L109 172L114 174L115 180" stroke="#141C16" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="110" y="198" textAnchor="middle" fill="#141C16" fontSize="8.5" fontWeight="700" fontFamily="Poppins, sans-serif">CHEETAH</text>
          <text x="110" y="207" textAnchor="middle" fill="#4E5B52" fontSize="5.8" fontWeight="600" fontFamily="sans-serif">INSECT KILLER</text>
          {/* Plug neck */}
          <rect x="92" y="216" width="36" height="10" rx="3" fill="#ECEFEA" stroke="#D1D7D2" />
          {/* Twin brass 2-pin plug */}
          <rect x="97" y="226" width="6.5" height="22" rx="3" fill="#C49A2C" />
          <rect x="116.5" y="226" width="6.5" height="22" rx="3" fill="#C49A2C" />
        </svg>
      )}

      {fallbackKind === 'insect-standing' && (
        <svg
          viewBox="0 0 220 260"
          className={compact ? 'h-4/5 w-auto drop-shadow-sm' : 'h-[78%] w-auto drop-shadow-md'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Ambient UV aura */}
          <ellipse cx="110" cy="112" rx="60" ry="64" fill="#2563EB" fillOpacity="0.2" />
          {/* Top carrying loop */}
          <path d="M96 32C96 22 124 22 124 32" stroke="#27272A" strokeWidth="5" strokeLinecap="round" />
          {/* Matte black dome top */}
          <path d="M62 52C62 39 74 32 110 32C146 32 158 39 158 52V60H62V52Z" fill="#18181B" />
          {/* Central UV lamp tube */}
          <rect x="86" y="60" width="48" height="114" rx="10" fill="#3B82F6" />
          <rect x="97" y="64" width="26" height="106" rx="8" fill="#EFF6FF" />
          {/* Electric grid rings */}
          {[72, 84, 96, 108, 120, 132, 144, 156].map((y) => (
            <line key={y} x1="74" y1={y} x2="146" y2={y} stroke="#1E3A8A" strokeWidth="1.5" strokeOpacity="0.7" />
          ))}
          {/* Black vertical cage pillars */}
          {[66, 80, 140, 154].map((x) => (
            <rect key={x} x={x - 3} y="58" width="6" height="122" rx="2" fill="#18181B" />
          ))}
          {/* Matte black standing base with easy-clean tray seam */}
          <path d="M56 178H164L168 220C168.5 226 163.5 231 157.5 231H62.5C56.5 231 51.5 226 52 220L56 178Z" fill="#18181B" />
          <line x1="55" y1="212" x2="165" y2="212" stroke="#3F3F46" strokeWidth="1.5" />
          {/* Front Cheetah badge */}
          <circle cx="110" cy="195" r="10" fill="#FDE68A" />
          <text x="110" y="224" textAnchor="middle" fill="#E4E4E7" fontSize="7.5" fontWeight="700" fontFamily="Poppins, sans-serif">CHEETAH STANDING</text>
        </svg>
      )}

      {fallbackKind === 'bulb-color' && (
        <svg
          viewBox="0 0 220 260"
          className={compact ? 'h-4/5 w-auto drop-shadow-sm' : 'h-[78%] w-auto drop-shadow-md'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Ambient color glow matching selected variant */}
          <circle
            cx="110"
            cy="92"
            r="68"
            fill={glowColor}
            fillOpacity={isWhiteBulb ? '0.45' : '0.24'}
          />
          {secondarySwatchHex && (
            <circle cx="122" cy="86" r="46" fill={secondarySwatchHex} fillOpacity="0.16" />
          )}
          {/* Diffuser dome */}
          <path
            d="M58 106C58 64 80 38 110 38C140 38 162 64 162 106V122H58V106Z"
            fill={isWhiteBulb ? '#FFFFFF' : glowColor}
            fillOpacity={isWhiteBulb ? '1' : '0.22'}
            stroke="#D6DCD7"
            strokeWidth="1.5"
          />
          {/* Inner glossy frosted highlight */}
          <path
            d="M62 106C62 68 82 42 110 42C138 42 158 68 158 106V120H62V106Z"
            fill="#FFFFFF"
            fillOpacity={isWhiteBulb ? '0.92' : '0.58'}
          />
          <ellipse cx="92" cy="74" rx="14" ry="22" transform="rotate(-18 92 74)" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Durable tapered body */}
          <path
            d="M58 122H162L144 186C142.5 191.5 137.5 195 131.8 195H88.2C82.5 195 77.5 191.5 76 186L58 122Z"
            fill="#F9FAF9"
            stroke="#D4DAD5"
            strokeWidth="1.5"
          />
          {/* Subtle color ring accent */}
          <rect
            x="64"
            y="122"
            width="92"
            height="5"
            rx="2.5"
            fill={isWhiteBulb ? '#0B6E1F' : swatchHex}
            fillOpacity={isWhiteBulb ? '0.2' : '0.85'}
          />
          <text x="110" y="158" textAnchor="middle" fill="#141C16" fontSize="9.5" fontWeight="700" fontFamily="Poppins, sans-serif">
            CHEETAH
          </text>
          <text x="110" y="170" textAnchor="middle" fill="#4E5B52" fontSize="6.5" fontWeight="600" fontFamily="sans-serif">
            SMD LED BULB
          </text>
          {/* Plug neck */}
          <rect x="88" y="195" width="44" height="16" rx="4" fill="#ECEFEA" stroke="#CFD6D1" />
          {/* Twin brass 2-pin plug */}
          <rect x="96" y="211" width="7" height="28" rx="3.5" fill="#C49A2C" />
          <rect x="117" y="211" width="7" height="28" rx="3.5" fill="#C49A2C" />
        </svg>
      )}

      {/* Subtle caption footer when not compact */}
      {!compact && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-brand-muted/85 pointer-events-none">
          <span className="font-medium truncate">{variantLabel ?? productName}</span>
          <span className="shrink-0 font-medium text-brand-green">Made in Pakistan</span>
        </div>
      )}
    </div>
  );
}
