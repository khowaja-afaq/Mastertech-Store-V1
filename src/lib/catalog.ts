import type { Product, ProductFilterOptions } from '../types/product';

export function getMinProductPrice(product: Product): number {
  if (product.basePricePKR <= 0) return 0;
  if (!product.variants.length) return product.basePricePKR;
  return Math.min(
    ...product.variants.map((v) => Math.max(0, product.basePricePKR + (v.priceDeltaPKR ?? 0)))
  );
}

export function getMaxProductPrice(product: Product): number {
  if (product.basePricePKR <= 0) return 0;
  if (!product.variants.length) return product.basePricePKR;
  return Math.max(
    ...product.variants.map((v) => Math.max(0, product.basePricePKR + (v.priceDeltaPKR ?? 0)))
  );
}

export function getAvailableBulbColors(products: Product[]): { label: string; swatchHex: string; secondarySwatchHex?: string }[] {
  const seen = new Map<string, { label: string; swatchHex: string; secondarySwatchHex?: string }>();
  for (const product of products) {
    for (const variant of product.variants) {
      if (variant.type === 'color' && variant.swatchHex && !seen.has(variant.label)) {
        seen.set(variant.label, {
          label: variant.label,
          swatchHex: variant.swatchHex,
          secondarySwatchHex: variant.secondarySwatchHex,
        });
      }
    }
  }
  return Array.from(seen.values());
}

export function getCatalogPriceBounds(products: Product[]): { min: number; max: number } {
  const prices = products.flatMap((p) =>
    p.variants.map((v) => Math.max(0, p.basePricePKR + (v.priceDeltaPKR ?? 0)))
  );
  if (prices.length === 0) return { min: 0, max: 5000 };
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

/**
 * Pure filter and sort pipeline used by the thin API layer.
 */
export function filterAndSortProducts(
  products: Product[],
  options: ProductFilterOptions = {}
): Product[] {
  const {
    category = 'all',
    searchQuery = '',
    minPrice,
    maxPrice,
    color = '',
    inStockOnly = false,
    sortBy = 'featured',
  } = options;

  const q = searchQuery.trim().toLowerCase();

  let result = products.filter((product) => {
    if (category && category !== 'all' && product.category !== category) {
      return false;
    }

    if (inStockOnly && !product.inStock) {
      return false;
    }

    if (color) {
      const hasColor = product.variants.some(
        (v) => v.type === 'color' && v.label.toLowerCase() === color.toLowerCase()
      );
      if (!hasColor) return false;
    }

    const lowest = getMinProductPrice(product);
    const highest = getMaxProductPrice(product);
    if (typeof minPrice === 'number' && highest < minPrice) {
      return false;
    }
    if (typeof maxPrice === 'number' && lowest > maxPrice) {
      return false;
    }

    if (q) {
      const searchable = [
        product.name,
        product.subtitle,
        product.brand,
        product.categoryLabel,
        product.shortDescription,
        ...product.tags,
        ...product.variants.map((v) => v.label),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(q)) {
        return false;
      }
    }

    return true;
  });

  switch (sortBy) {
    case 'price-asc':
      result = [...result].sort((a, b) => getMinProductPrice(a) - getMinProductPrice(b));
      break;
    case 'price-desc':
      result = [...result].sort((a, b) => getMinProductPrice(b) - getMinProductPrice(a));
      break;
    case 'newest':
      result = [...result].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case 'featured':
    default:
      break;
  }

  return result;
}
