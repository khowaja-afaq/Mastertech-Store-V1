import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { buildProductWhatsAppUrl, formatPKR, getVariantPricePKR } from '../../lib/format';
import type { Product, Variant } from '../../types/product';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<Variant>(product.variants[0]);

  const unitPrice = getVariantPricePKR(product, selectedVariant);
  const matchingImage =
    product.images.find((img) => img.variantId === selectedVariant.id) ?? product.images[0];

  const fallbackKind =
    matchingImage?.fallbackKind === 'poster'
      ? product.category === 'led-bulbs'
        ? 'bulb-color'
        : 'insect-plugin'
      : matchingImage?.fallbackKind ?? 'insect-plugin';

  const whatsappUrl = buildProductWhatsAppUrl(product.name, selectedVariant.label, 1);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, 1, true);
  };

  return (
    <article className="group bg-brand-surface rounded-[var(--radius-card)] border border-brand-border/90 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col overflow-hidden">
      {/* Product image / visual link */}
      <Link
        to={`/product/${product.slug}`}
        className="block relative aspect-[4/3] w-full overflow-hidden bg-brand-subtle"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual
          src={selectedVariant.imagePath ?? matchingImage?.src}
          posterSrc={matchingImage?.posterSrc}
          alt={matchingImage?.alt ?? product.name}
          productName={product.name}
          variantLabel={selectedVariant.label}
          fallbackKind={fallbackKind}
          swatchHex={selectedVariant.swatchHex}
          secondarySwatchHex={selectedVariant.secondarySwatchHex}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      {/* Card content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-2 text-xs text-brand-muted mb-1.5">
          <span className="truncate">
            {product.brand} <span aria-hidden="true">·</span> {product.categoryLabel}
          </span>
          <span className="shrink-0 font-medium text-brand-green">
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <h3 className="font-display font-semibold text-base sm:text-[17px] text-brand-ink leading-snug">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-brand-green transition-colors focus-visible:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm text-brand-muted line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Interactive variant selector (color swatches for bulbs, model selector for insect killer) */}
        {product.variants.length > 0 && (
          <div className="mt-3.5">
            <div className="text-xs text-brand-muted mb-1.5 truncate">
              {selectedVariant.type === 'color' ? 'Color' : 'Model'}:{' '}
              <span className="font-medium text-brand-ink">{selectedVariant.label}</span>
            </div>

            {selectedVariant.type === 'color' ? (
              <div className="flex items-center flex-wrap gap-2" role="group" aria-label={`Select color for ${product.name}`}>
                {product.variants.map((variant) => {
                  const isActive = variant.id === selectedVariant.id;
                  const bgStyle = variant.secondarySwatchHex
                    ? {
                        background: `linear-gradient(135deg, ${variant.swatchHex} 50%, ${variant.secondarySwatchHex} 50%)`,
                      }
                    : { backgroundColor: variant.swatchHex };

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      title={variant.label}
                      aria-label={`Select ${variant.label} color`}
                      aria-pressed={isActive}
                      className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                        isActive
                          ? 'ring-2 ring-brand-green ring-offset-2 border-brand-ink/40 scale-105'
                          : 'border-brand-ink/25 hover:scale-105'
                      }`}
                      style={bgStyle}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Select model for ${product.name}`}>
                {product.variants.map((variant) => {
                  const isActive = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      aria-pressed={isActive}
                      className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-brand-green-tint border-brand-green text-brand-green-dark'
                          : 'bg-brand-canvas border-brand-border text-brand-muted hover:border-brand-green/50 hover:text-brand-ink'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Price & Actions pinned to card bottom for uniform grid alignment */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <span className="font-display font-bold text-lg text-brand-ink tabular-nums">
              {formatPKR(unitPrice)}
            </span>
            {product.priceIsPlaceholder && unitPrice > 0 && (
              <span className="text-[11px] text-brand-muted">Est. retail</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock || !selectedVariant.inStock}
              aria-label={`Add ${product.name} (${selectedVariant.label}) to cart`}
              className="w-full min-h-[42px] px-4 py-2.5 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark disabled:bg-brand-border disabled:text-brand-muted text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} (${selectedVariant.label}) on WhatsApp`}
              className="w-full min-h-[38px] px-3 py-2 rounded-[var(--radius-control)] border border-brand-green/30 text-brand-green-dark hover:bg-brand-green-tint text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
