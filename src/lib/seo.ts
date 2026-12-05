import { STORE_CONFIG } from '../data/products';
import type { Product } from '../types/product';

export function buildProductJsonLd(product: Product, url: string): Record<string, unknown> {
  const prices = product.variants.map((v) =>
    Math.max(0, product.basePricePKR + (v.priceDeltaPKR ?? 0))
  );
  const lowPrice = prices.length ? Math.min(...prices) : product.basePricePKR;
  const highPrice = prices.length ? Math.max(...prices) : product.basePricePKR;

  const offers =
    product.basePricePKR > 0
      ? {
          '@type': 'AggregateOffer',
          priceCurrency: 'PKR',
          lowPrice: lowPrice.toString(),
          highPrice: highPrice.toString(),
          offerCount: product.variants.length,
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        }
      : {
          '@type': 'Offer',
          priceCurrency: 'PKR',
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        };

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: `${STORE_CONFIG.brandName} (${product.brand})`,
    },
    manufacturer: {
      '@type': 'Organization',
      name: product.manufacturer,
    },
    category: product.categoryLabel,
    sku: product.variants[0]?.sku ?? product.id,
    url,
    offers,
  };
}
