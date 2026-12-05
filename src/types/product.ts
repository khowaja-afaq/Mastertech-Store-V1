export type ProductCategorySlug = 'insect-killers' | 'led-bulbs';

export type VariantType = 'color' | 'model';

export interface Variant {
  id: string;
  label: string;
  type: VariantType;
  swatchHex?: string;
  secondarySwatchHex?: string;
  priceDeltaPKR?: number;
  sku: string;
  inStock: boolean;
  /** Optional relative image slot in /public/products/<slug>/ */
  imagePath?: string;
}

export interface ProductSpec {
  key: string;
  value: string;
  /** Marks specs awaiting factory confirmation (no fabricated values) */
  pendingConfirmation?: boolean;
}

export interface ProductFeature {
  id: string;
  title: string;
  subtitle: string;
  icon: 'uv' | 'grid' | 'base' | 'tray' | 'bright' | 'durable' | 'energy' | 'leaf';
  ringColor: 'green' | 'red';
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductImage {
  id: string;
  /** Drop real photos into /public/products/<slug>/ to auto-replace visual fallbacks */
  src: string;
  alt: string;
  caption: string;
  /** Optional poster reference path (bundled in /public/assets/aistudio/) */
  posterSrc?: string;
  /** Visual renderer key when real product photo has not been uploaded yet */
  fallbackKind: 'insect-plugin' | 'insect-standing' | 'bulb-color' | 'poster';
  variantId?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  brand: 'Cheetah';
  manufacturer: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  features: ProductFeature[];
  specs: ProductSpec[];
  safetyNotes: string[];
  usageSteps: string[];
  faqs: ProductFAQ[];
  images: ProductImage[];
  variants: Variant[];
  /**
   * Placeholder PKR retail price.
   * Set to 0 to display "Price on request" across the storefront.
   */
  basePricePKR: number;
  priceIsPlaceholder?: boolean;
  inStock: boolean;
  tags: string[];
  createdAt: string;
  /**
   * EXTENSION POINT: Reviews & ratings
   * Replace with aggregated review metrics once backend reviews service is added.
   */
  ratingPlaceholder?: {
    label: string;
    note: string;
  };
}

export interface CategoryInfo {
  slug: ProductCategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  posterSrc: string;
  visualKind: 'insect-plugin' | 'bulb-color';
}

export type ProductSortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface ProductFilterOptions {
  category?: ProductCategorySlug | 'all';
  searchQuery?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  inStockOnly?: boolean;
  sortBy?: ProductSortOption;
}
