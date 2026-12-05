import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPKR } from '../../lib/format';
import { ProductVisual } from '../product/ProductVisual';

export function MiniCartDrawer() {
  const { items, totals, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={closeDrawer}
        className="fixed inset-0 bg-brand-ink/45 backdrop-blur-[1px] transition-opacity cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-md bg-brand-surface h-full shadow-[var(--shadow-drawer)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-brand-green" aria-hidden="true" />
            <h2 className="font-display font-semibold text-lg text-brand-ink">
              Your Cart <span className="text-brand-muted font-normal text-sm tabular-nums">({totals.itemCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-muted hover:text-brand-ink hover:bg-brand-subtle transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-brand-green-tint text-brand-green flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="font-display font-semibold text-brand-ink">Your cart is empty</p>
              <p className="text-sm text-brand-muted mt-1 max-w-xs">
                Explore original Cheetah Insect Killers and SMD Energy Saving LED Bulbs.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-5 px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-red text-white text-sm font-semibold hover:bg-brand-red-dark transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-brand-border">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-3.5">
                  <Link
                    to={`/product/${item.productSlug}`}
                    onClick={closeDrawer}
                    className="w-20 h-20 rounded-xl overflow-hidden bg-brand-subtle border border-brand-border/70 shrink-0"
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

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.productSlug}`}
                        onClick={closeDrawer}
                        className="font-display font-semibold text-sm text-brand-ink hover:text-brand-green transition-colors line-clamp-2"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.productName} (${item.variantLabel})`}
                        className="p-1.5 text-brand-muted hover:text-brand-red transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-brand-muted mt-0.5 truncate">
                      {item.variantLabel}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-brand-border rounded-lg bg-brand-canvas">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.productName} (${item.variantLabel})`}
                          className="w-8 h-8 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.productName} (${item.variantLabel})`}
                          className="w-8 h-8 flex items-center justify-center text-brand-ink hover:bg-brand-subtle rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-display font-semibold text-sm text-brand-ink tabular-nums">
                        {formatPKR(item.unitPricePKR * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && (
          <div className="border-t border-brand-border bg-brand-canvas p-5 space-y-3.5">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-brand-muted">
                <span>Subtotal</span>
                <span className="font-medium text-brand-ink tabular-nums">
                  {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.subtotalPKR)}
                </span>
              </div>
              <div className="flex items-center justify-between text-brand-muted">
                <span>Cash on Delivery Estimate</span>
                <span className="tabular-nums">{formatPKR(totals.deliveryFeePKR)}</span>
              </div>
              <div className="flex items-center justify-between font-display font-bold text-base text-brand-ink pt-2 border-t border-brand-border">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.totalPKR)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="min-h-[44px] px-4 py-2.5 rounded-[var(--radius-control)] border border-brand-green text-brand-green-dark hover:bg-brand-green-tint text-sm font-semibold flex items-center justify-center transition-colors whitespace-nowrap"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="min-h-[44px] px-4 py-2.5 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
