import {
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FeatureCircleIcon } from '../components/product/FeatureCircleIcon';
import { ProductCard } from '../components/product/ProductCard';
import { ProductVisual } from '../components/product/ProductVisual';
import { STORE_CONFIG } from '../data/products';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { getProductBySlug, getRelatedProducts } from '../lib/api';
import { buildProductWhatsAppUrl, formatPKR, getVariantPricePKR } from '../lib/format';
import { buildProductJsonLd } from '../lib/seo';
import type { Product, Variant } from '../types/product';

type DetailTab = 'description' | 'specifications' | 'safety' | 'faq';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedVariant, setSelectedVariant] = useState<Variant | undefined>(undefined);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveImageIndex(0);
    setQuantity(1);
    setActiveTab('description');

    if (!slug) {
      setProduct(undefined);
      setLoading(false);
      return;
    }

    Promise.all([getProductBySlug(slug), getRelatedProducts(slug)]).then(([prod, rel]) => {
      if (active) {
        setProduct(prod);
        setSelectedVariant(prod?.variants[0]);
        setRelated(rel);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [slug]);

  const jsonLd = useMemo(() => {
    if (!product || typeof window === 'undefined') return null;
    return buildProductJsonLd(product, window.location.href);
  }, [product]);

  usePageMeta({
    title: product
      ? `${product.name} — Mastertech Store`
      : 'Product Details — Mastertech Store',
    description:
      product?.shortDescription ??
      'Original Mastertech & Cheetah electrical products made in Pakistan.',
    jsonLd,
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 aspect-square bg-brand-subtle rounded-[var(--radius-card)]" />
          <div className="lg:col-span-6 space-y-4">
            <div className="h-4 w-32 bg-brand-subtle rounded" />
            <div className="h-9 w-3/4 bg-brand-subtle rounded" />
            <div className="h-7 w-40 bg-brand-subtle rounded" />
            <div className="h-24 w-full bg-brand-subtle rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
          Product Not Found
        </h1>
        <p className="text-brand-muted mt-2">
          The product you are looking for is unavailable or may have been moved.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-[var(--radius-control)] bg-brand-red text-white font-semibold text-sm hover:bg-brand-red-dark transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const unitPrice = getVariantPricePKR(product, selectedVariant);
  const activeImage = product.images[activeImageIndex] ?? product.images[0];
  const whatsappUrl = buildProductWhatsAppUrl(product.name, selectedVariant.label, quantity);

  const handleVariantSelect = (variant: Variant) => {
    setSelectedVariant(variant);
    const matchingIdx = product.images.findIndex((img) => img.variantId === variant.id);
    if (matchingIdx >= 0) {
      setActiveImageIndex(matchingIdx);
    } else if (activeImage?.fallbackKind === 'poster') {
      setActiveImageIndex(0);
    }
  };

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity, true);
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity, false);
    navigate('/checkout');
  };

  const isInsectKiller = product.category === 'insect-killers';

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-brand-muted mb-6 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-green">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/category/${product.category}`} className="hover:text-brand-green">
            {product.categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-ink font-medium">{product.name}</span>
        </nav>

        {/* Contiguous Purchase Module: Sticky Gallery Left + Purchase Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3.5">
            <div className="aspect-[4/3.6] w-full rounded-[var(--radius-card)] overflow-hidden bg-brand-surface border border-brand-border shadow-[var(--shadow-card)]">
              <ProductVisual
                src={
                  activeImage.fallbackKind === 'bulb-color'
                    ? selectedVariant.imagePath ?? activeImage.src
                    : activeImage.src
                }
                posterSrc={activeImage.posterSrc}
                alt={activeImage.alt}
                productName={product.name}
                variantLabel={
                  activeImage.fallbackKind === 'poster'
                    ? activeImage.caption
                    : selectedVariant.label
                }
                fallbackKind={activeImage.fallbackKind}
                swatchHex={selectedVariant.swatchHex}
                secondarySwatchHex={selectedVariant.secondarySwatchHex}
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3" role="group" aria-label="Product gallery thumbnails">
              {product.images.map((img, idx) => {
                const isSelected = idx === activeImageIndex;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`Show ${img.caption}`}
                    aria-pressed={isSelected}
                    className={`rounded-xl overflow-hidden border-2 transition-all text-left bg-brand-surface cursor-pointer ${
                      isSelected
                        ? 'border-brand-green shadow-sm'
                        : 'border-brand-border hover:border-brand-green/50'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full">
                      <ProductVisual
                        src={img.src}
                        posterSrc={img.posterSrc}
                        alt={img.caption}
                        productName={product.name}
                        variantLabel={img.caption}
                        fallbackKind={img.fallbackKind}
                        swatchHex={selectedVariant.swatchHex}
                        secondarySwatchHex={selectedVariant.secondarySwatchHex}
                        compact
                      />
                    </div>
                    <p className="px-2 py-1.5 text-[11px] font-medium text-brand-ink truncate bg-brand-surface border-t border-brand-border/60">
                      {img.caption}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Purchase Module */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-brand-muted">
                {product.brand} by {STORE_CONFIG.brandName} <span aria-hidden="true">·</span>{' '}
                {product.manufacturer} <span aria-hidden="true">·</span> SKU:{' '}
                <span className="font-mono text-brand-ink">{selectedVariant.sku}</span>
              </p>

              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2rem] text-brand-ink mt-1.5 leading-tight">
                {product.name}
              </h1>
              <p className="text-sm font-medium text-brand-green mt-1">{product.subtitle}</p>

              {/* Rating placeholder — clearly labeled extension point */}
              <div className="mt-3 flex items-center gap-2 text-xs text-brand-muted">
                <div className="flex items-center gap-0.5 text-brand-border" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>{product.ratingPlaceholder?.label ?? 'Customer reviews coming soon'}</span>
              </div>
            </div>

            {/* Price */}
            <div className="pt-2 border-t border-brand-border">
              <div className="flex items-baseline gap-3">
                <span
                  data-testid="pdp-price"
                  className="font-display font-bold text-3xl text-brand-ink tabular-nums"
                >
                  {formatPKR(unitPrice)}
                </span>
                {product.priceIsPlaceholder && unitPrice > 0 && (
                  <span className="text-xs text-brand-muted">
                    Placeholder retail price (confirm on WhatsApp)
                  </span>
                )}
              </div>
              <p className="text-xs text-brand-green font-medium mt-1">
                {selectedVariant.inStock ? 'In Stock · Ready for Cash on Delivery' : 'Currently Out of Stock'}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-brand-muted leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Visible High-Voltage Safety Notice for Cheetah Insect Killer */}
            {isInsectKiller && (
              <div
                role="note"
                aria-label="Electrical safety warning"
                className="rounded-xl bg-brand-red-tint border border-brand-red/25 p-4 flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-display font-semibold text-brand-red-dark">
                    Safety Notice: High voltage. Do not touch the electric net.
                  </p>
                  <p className="text-xs text-brand-ink/80 mt-0.5">
                    Power Supply: AC 220V, 50/60Hz. Always unplug before cleaning the insect collection tray.
                  </p>
                </div>
              </div>
            )}

            {/* Variant Selector */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-display font-semibold text-brand-ink">
                  {selectedVariant.type === 'color' ? 'Select Color' : 'Select Model'}
                </span>
                <span className="text-brand-green-dark font-medium">{selectedVariant.label}</span>
              </div>

              {selectedVariant.type === 'color' ? (
                <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Bulb color options">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === selectedVariant.id;
                    const swatchBg = variant.secondarySwatchHex
                      ? {
                          background: `linear-gradient(135deg, ${variant.swatchHex} 50%, ${variant.secondarySwatchHex} 50%)`,
                        }
                      : { backgroundColor: variant.swatchHex };
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleVariantSelect(variant)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-[var(--radius-control)] border text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'border-brand-green bg-brand-green-tint text-brand-green-dark font-semibold ring-1 ring-brand-green'
                            : 'border-brand-border bg-brand-surface text-brand-ink hover:border-brand-green/60'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full border border-brand-ink/25 shrink-0"
                          style={swatchBg}
                        />
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Insect killer models">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === selectedVariant.id;
                    const vPrice = getVariantPricePKR(product, variant);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleVariantSelect(variant)}
                        className={`p-3.5 rounded-[var(--radius-control)] border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-brand-green bg-brand-green-tint ring-1 ring-brand-green'
                            : 'border-brand-border bg-brand-surface hover:border-brand-green/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-semibold text-sm text-brand-ink">
                            {variant.label}
                          </span>
                          <span className="text-xs font-semibold text-brand-green-dark tabular-nums">
                            {formatPKR(vPrice)}
                          </span>
                        </div>
                        <p className="text-xs text-brand-muted mt-1">SKU: {variant.sku}</p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quantity Stepper + Primary CTAs */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm font-display font-semibold text-brand-ink">Quantity</span>
                <div className="inline-flex items-center border border-brand-border rounded-[var(--radius-control)] bg-brand-surface">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-l-[var(--radius-control)] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-12 text-center font-display font-semibold text-sm tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-r-[var(--radius-control)] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock || !selectedVariant.inStock}
                  className="min-h-[48px] px-5 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark disabled:bg-brand-border disabled:text-brand-muted text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock || !selectedVariant.inStock}
                  className="min-h-[48px] px-5 py-3 rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark disabled:bg-brand-border disabled:text-brand-muted text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Buy Now (COD)</span>
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] border border-brand-green text-brand-green-dark hover:bg-brand-green-tint font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Directly on WhatsApp</span>
              </a>
            </div>

            {/* Delivery Trust Strip */}
            <div className="pt-4 border-t border-brand-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-brand-muted">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                <span>
                  Flat {formatPKR(STORE_CONFIG.flatDeliveryFeePKR)} Cash on Delivery ({STORE_CONFIG.expectedDeliveryWindow})
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                <span>Original Made in Pakistan · {STORE_CONFIG.manufacturer}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Icon Row mirroring the Cheetah posters */}
        <section aria-label="Product highlights" className="mt-14 pt-10 border-t border-brand-border">
          <h2 className="font-display font-bold text-xl text-brand-ink mb-6">
            Key Product Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.features.map((feat) => (
              <div
                key={feat.id}
                className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-5 flex items-start gap-4 shadow-[var(--shadow-card)]"
              >
                <FeatureCircleIcon icon={feat.icon} ringColor={feat.ringColor} size="md" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-brand-ink">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    {feat.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs: Description, Specifications, Safety & Usage, FAQ */}
        <section aria-label="Detailed product information" className="mt-12">
          <div
            role="tablist"
            aria-label="Product information tabs"
            className="flex items-center gap-1 overflow-x-auto border-b border-brand-border pb-px"
          >
            {[
              { id: 'description' as const, label: 'Description' },
              { id: 'specifications' as const, label: 'Specifications' },
              { id: 'safety' as const, label: 'Safety & Usage' },
              { id: 'faq' as const, label: 'FAQ' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-display font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'border-brand-green text-brand-green-dark'
                      : 'border-transparent text-brand-muted hover:text-brand-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="bg-brand-surface rounded-b-[var(--radius-card)] border border-t-0 border-brand-border p-6 sm:p-8">
            {activeTab === 'description' && (
              <div id="panel-description" role="tabpanel" aria-labelledby="tab-description" className="max-w-3xl space-y-4">
                <p className="text-sm sm:text-base text-brand-ink leading-relaxed">
                  {product.description}
                </p>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Every Mastertech and Cheetah unit is manufactured by {product.manufacturer} with
                  attention to dependable fit, clean everyday operation, and lasting value—carrying
                  forward our commitment since {STORE_CONFIG.foundedYear}.
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div id="panel-specifications" role="tabpanel" aria-labelledby="tab-specifications" className="max-w-3xl">
                <dl className="divide-y divide-brand-border text-sm">
                  {product.specs.map((spec) => (
                    <div key={spec.key} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                      <dt className="sm:col-span-5 font-medium text-brand-muted">{spec.key}</dt>
                      <dd
                        className={`sm:col-span-7 font-medium ${
                          spec.pendingConfirmation ? 'text-brand-muted italic' : 'text-brand-ink'
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === 'safety' && (
              <div id="panel-safety" role="tabpanel" aria-labelledby="tab-safety" className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-semibold text-base text-brand-red-dark mb-3">
                    Safety Guidelines
                  </h3>
                  <ul className="space-y-2.5 text-sm text-brand-ink">
                    {product.safetyNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-base text-brand-green-dark mb-3">
                    Recommended Usage
                  </h3>
                  <ol className="space-y-2.5 text-sm text-brand-ink list-decimal list-inside">
                    {product.usageSteps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div id="panel-faq" role="tabpanel" aria-labelledby="tab-faq" className="max-w-3xl divide-y divide-brand-border">
                {product.faqs.map((faq, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display font-semibold text-sm sm:text-base text-brand-ink">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-brand-muted mt-1.5 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section aria-label="Related products" className="mt-14 pt-10 border-t border-brand-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-brand-ink">
                Also From Cheetah
              </h2>
              <Link to="/shop" className="text-sm font-semibold text-brand-green hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Purchase Bar (compact 60px -> total mobile sticky <= 14% of 844px viewport) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-brand-surface/95 backdrop-blur-md border-t border-brand-border px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="min-w-0">
          <p className="text-[11px] text-brand-muted truncate">{selectedVariant.label}</p>
          <p className="font-display font-bold text-base text-brand-ink tabular-nums leading-tight">
            {formatPKR(unitPrice * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!product.inStock || !selectedVariant.inStock}
          className="min-h-[42px] px-5 py-2 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
