import { ArrowLeft, ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductVisual } from '../components/product/ProductVisual';
import { STORE_CONFIG } from '../data/products';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildOrderWhatsAppUrl, formatPKR } from '../lib/format';

export function CartPage() {
  const { items, totals, updateQuantity, removeItem } = useCart();

  usePageMeta({
    title: 'Shopping Cart — Mastertech Store',
    description: 'Review your selected Mastertech & Cheetah products and proceed to Cash on Delivery checkout.',
  });

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-green-tint text-brand-green flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
          Your Shopping Cart Is Empty
        </h1>
        <p className="text-sm sm:text-base text-brand-muted mt-2 max-w-md mx-auto">
          Browse our Cheetah Insect Killers and SMD Energy Saving LED Bulbs to start an order.
        </p>
        <Link
          to="/shop"
          className="mt-7 min-h-[46px] px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const whatsappOrderUrl = buildOrderWhatsAppUrl(items, totals);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-brand-border">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
            Shopping Cart
          </h1>
          <p className="text-sm text-brand-muted mt-1 tabular-nums">
            {totals.itemCount} item{totals.itemCount === 1 ? '' : 's'} in your cart
          </p>
        </div>
        <Link
          to="/shop"
          className="text-sm font-semibold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* Line Items */}
        <div className="lg:col-span-8 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] divide-y divide-brand-border">
          {items.map((item) => (
            <div key={item.key} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-5">
              <Link
                to={`/product/${item.productSlug}`}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-brand-subtle border border-brand-border/80 shrink-0"
              >
                <ProductVisual
                  src={item.imageSrc}
                  alt={item.productName}
                  productName={item.productName}
                  variantLabel={item.variantLabel}
                  fallbackKind={item.fallbackKind}
                  swatchHex={item.swatchHex}
                  compact
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      to={`/product/${item.productSlug}`}
                      className="font-display font-semibold text-base sm:text-lg text-brand-ink hover:text-brand-green transition-colors"
                    >
                      {item.productName}
                    </Link>
                    <p className="text-sm text-brand-muted mt-0.5">
                      Variant: <span className="font-medium text-brand-ink">{item.variantLabel}</span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono text-xs">{item.variantSku}</span>
                    </p>
                    <p className="text-xs text-brand-muted mt-1 tabular-nums">
                      Unit price: {formatPKR(item.unitPricePKR)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.productName} (${item.variantLabel}) from cart`}
                    className="p-2 rounded-lg text-brand-muted hover:text-brand-red hover:bg-brand-red-tint transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-brand-border rounded-[var(--radius-control)] bg-brand-canvas">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label={`Decrease quantity for ${item.productName} (${item.variantLabel})`}
                      className="w-10 h-10 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-l-[var(--radius-control)] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label={`Increase quantity for ${item.productName} (${item.variantLabel})`}
                      className="w-10 h-10 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-r-[var(--radius-control)] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="font-display font-bold text-lg text-brand-ink tabular-nums">
                    {formatPKR(item.unitPricePKR * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Sidebar */}
        <aside
          aria-label="Order summary"
          className="lg:col-span-4 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 space-y-5 lg:sticky lg:top-24"
        >
          <h2 className="font-display font-bold text-lg text-brand-ink">Order Summary</h2>

          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-brand-muted">
              <dt>Subtotal ({totals.itemCount} items)</dt>
              <dd className="font-semibold text-brand-ink tabular-nums">
                {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.subtotalPKR)}
              </dd>
            </div>
            <div className="flex items-center justify-between text-brand-muted">
              <dt>Flat Delivery Estimate</dt>
              <dd className="font-medium text-brand-ink tabular-nums">
                {formatPKR(totals.deliveryFeePKR)}
              </dd>
            </div>
            <div className="pt-3 border-t border-brand-border flex items-center justify-between font-display font-bold text-lg text-brand-ink">
              <dt>Order Total</dt>
              <dd className="tabular-nums">
                {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.totalPKR)}
              </dd>
            </div>
          </dl>

          <p className="text-xs text-brand-muted leading-relaxed">
            Payment Method: <strong className="text-brand-ink">Cash on Delivery</strong> available
            across Pakistan ({STORE_CONFIG.expectedDeliveryWindow}).
          </p>

          <div className="space-y-2.5 pt-1">
            <Link
              to="/checkout"
              className="w-full min-h-[48px] px-5 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-[var(--radius-control)] border border-brand-green text-brand-green-dark hover:bg-brand-green-tint font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order Cart via WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
