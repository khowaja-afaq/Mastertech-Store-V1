import {
  Award,
  Droplets,
  Grid2x2,
  Leaf,
  Lightbulb,
  Plug,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import type { ProductFeature } from '../../types/product';

export type CircleIconType =
  | ProductFeature['icon']
  | 'quality'
  | 'easy';

interface FeatureCircleIconProps {
  icon: CircleIconType;
  ringColor?: 'green' | 'red';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Reuses the official Cheetah product posters' signature icon-in-circle style:
 * outer brand-green or brand-red ring encircling a crisp white icon on Mastertech green.
 */
export function FeatureCircleIcon({
  icon,
  ringColor = 'green',
  size = 'md',
}: FeatureCircleIconProps) {
  const sizeClasses = {
    sm: 'w-10 h-10 p-0.5',
    md: 'w-12 h-12 p-1',
    lg: 'w-14 h-14 p-1',
  }[size];

  const iconSize = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }[size];

  const ringClass =
    ringColor === 'red'
      ? 'ring-2 ring-brand-red bg-brand-red/10'
      : 'ring-2 ring-brand-green-light bg-brand-green-tint';

  const renderGlyph = () => {
    switch (icon) {
      case 'uv':
        return <Lightbulb className={iconSize} />;
      case 'grid':
        return <Zap className={iconSize} />;
      case 'base':
        return <Plug className={iconSize} />;
      case 'tray':
        return <Droplets className={iconSize} />;
      case 'bright':
        return <Sun className={iconSize} />;
      case 'durable':
        return <ShieldCheck className={iconSize} />;
      case 'energy':
      case 'leaf':
        return <Leaf className={iconSize} />;
      case 'quality':
        return <Award className={iconSize} />;
      case 'easy':
        return <Sparkles className={iconSize} />;
      default:
        return <Grid2x2 className={iconSize} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 ${sizeClasses} ${ringClass}`}
      aria-hidden="true"
    >
      <span className="w-full h-full rounded-full bg-brand-green text-white flex items-center justify-center">
        {renderGlyph()}
      </span>
    </span>
  );
}
