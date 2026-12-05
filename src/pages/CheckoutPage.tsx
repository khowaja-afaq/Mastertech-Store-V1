import { ArrowLeft, CheckCircle2, Lock, MessageCircle, ShoppingBag } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductVisual } from '../components/product/ProductVisual';
import { PAKISTAN_CITIES, PAKISTAN_PROVINCES, STORE_CONFIG } from '../data/products';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { createOrder } from '../lib/api';
import { buildOrderWhatsAppUrl, formatPKR, validateCheckoutForm } from '../lib/format';
import type { CheckoutFormData, CheckoutValidationErrors } from '../types/order';

/**
 * EXTENSION POINT — PAYMENT GATEWAYS
 * JazzCash, Easypaisa, and Card options are intentionally disabled placeholders ("Coming soon").
 * When a payment backend is ready, enable these radios and initiate gateway sessions in `src/lib/api.ts`.
 */
const COMING_SOON_PAYMENTS = [
  { id: 'jazzcash', label: 'JazzCash Mobile Account' },
  { id: 'easypaisa', label: 'Easypaisa Wallet' },
  { id: 'card', label: 'Debit / Credit Card (Visa & Mastercard)' },
] as const;

export function CheckoutPage() {
  const { items, totals, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    province: '',
    notes: '',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  usePageMeta({
    title: 'Checkout — Mastertech Store',
    description: 'Complete your Mastertech Cash on Delivery order across Pakistan.',
  });

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-green-tint text-brand-green flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
          Your Cart Is Empty
        </h1>
        <p className="text-sm sm:text-base text-brand-muted mt-2">
          Add a Cheetah product to your cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const updateField = <K extends keyof CheckoutFormData>(field: K, value: CheckoutFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCityChange = (selectedCity: string) => {
    const match = PAKISTAN_CITIES.find((c) => c.city === selectedCity);
    setForm((prev) => ({
      ...prev,
      city: selectedCity,
      province: match ? match.province : prev.province,
    }));
    setErrors((prev) => ({
      ...prev,
      city: undefined,
      province: match ? undefined : prev.province,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`checkout-${firstKey}`);
      el?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const order = await createOrder(form, items, totals);
      clearCart();
      navigate(`/order-confirmation?orderId=${encodeURIComponent(order.orderId)}`, {
        state: { order },
        replace: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappCheckoutUrl = buildOrderWhatsAppUrl(items, totals, form);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="pb-6 border-b border-brand-border flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
            Cash on Delivery Checkout
          </h1>
          <p className="text-sm text-brand-muted mt-1">
            Fast single-page checkout — no account required.
          </p>
        </div>
        <Link
          to="/cart"
          className="text-sm font-semibold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Cart</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
        {/* 3 Stacked Checkout Form Sections */}
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-6">
          {/* Section 1: Contact */}
          <section
            aria-labelledby="checkout-sec-contact"
            className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-brand-green text-white text-xs font-display font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <h2 id="checkout-sec-contact" className="font-display font-bold text-lg text-brand-ink">
                Contact Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-fullName" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Full Name <span className="text-brand-red">*</span>
                </label>
                <input
                  id="checkout-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g., Ahmed Siddiqui"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                    errors.fullName
                      ? 'border-brand-red focus:border-brand-red'
                      : 'border-brand-border focus:border-brand-green'
                  }`}
                />
                {errors.fullName && (
                  <p id="error-fullName" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Mobile Number (Pakistan) <span className="text-brand-red">*</span>
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="03XX XXXXXXX or +92 3XX XXXXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : 'hint-phone'}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                    errors.phone
                      ? 'border-brand-red focus:border-brand-red'
                      : 'border-brand-border focus:border-brand-green'
                  }`}
                />
                {errors.phone ? (
                  <p id="error-phone" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                    {errors.phone}
                  </p>
                ) : (
                  <p id="hint-phone" className="text-[11px] text-brand-muted mt-1">
                    Used for delivery call &amp; WhatsApp confirmation
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-sm font-medium text-brand-ink mb-1.5">
                Email Address <span className="text-xs text-brand-muted font-normal">(Optional)</span>
              </label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                  errors.email
                    ? 'border-brand-red focus:border-brand-red'
                    : 'border-brand-border focus:border-brand-green'
                }`}
              />
              {errors.email && (
                <p id="error-email" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                  {errors.email}
                </p>
              )}
            </div>
          </section>

          {/* Section 2: Delivery */}
          <section
            aria-labelledby="checkout-sec-delivery"
            className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-brand-green text-white text-xs font-display font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <h2 id="checkout-sec-delivery" className="font-display font-bold text-lg text-brand-ink">
                Delivery Address
              </h2>
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-sm font-medium text-brand-ink mb-1.5">
                Complete Street / House Address <span className="text-brand-red">*</span>
              </label>
              <input
                id="checkout-address"
                name="address"
                type="text"
                autoComplete="street-address"
                required
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="House / Flat #, Street, Block / Sector, Area"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'error-address' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                  errors.address
                    ? 'border-brand-red focus:border-brand-red'
                    : 'border-brand-border focus:border-brand-green'
                }`}
              />
              {errors.address && (
                <p id="error-address" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                  {errors.address}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-city" className="block text-sm font-medium text-brand-ink mb-1.5">
                  City <span className="text-brand-red">*</span>
                </label>
                <select
                  id="checkout-city"
                  name="city"
                  required
                  value={form.city}
                  onChange={(e) => handleCityChange(e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'error-city' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                    errors.city
                      ? 'border-brand-red focus:border-brand-red'
                      : 'border-brand-border focus:border-brand-green'
                  }`}
                >
                  <option value="">Select city</option>
                  {PAKISTAN_CITIES.map((entry) => (
                    <option key={entry.city} value={entry.city}>
                      {entry.city}
                    </option>
                  ))}
                  <option value="Other City">Other City (Specify in notes)</option>
                </select>
                {errors.city && (
                  <p id="error-city" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-province" className="block text-sm font-medium text-brand-ink mb-1.5">
                  Province / Region <span className="text-brand-red">*</span>
                </label>
                <select
                  id="checkout-province"
                  name="province"
                  required
                  value={form.province}
                  onChange={(e) => updateField('province', e.target.value)}
                  aria-invalid={Boolean(errors.province)}
                  aria-describedby={errors.province ? 'error-province' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] border text-sm bg-brand-canvas focus:bg-brand-surface focus:outline-none ${
                    errors.province
                      ? 'border-brand-red focus:border-brand-red'
                      : 'border-brand-border focus:border-brand-green'
                  }`}
                >
                  <option value="">Select province</option>
                  {PAKISTAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
                {errors.province && (
                  <p id="error-province" role="alert" className="text-xs text-brand-red mt-1 font-medium">
                    {errors.province}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-sm font-medium text-brand-ink mb-1.5">
                Delivery Notes <span className="text-xs text-brand-muted font-normal">(Optional)</span>
              </label>
              <textarea
                id="checkout-notes"
                name="notes"
                rows={2}
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Nearest landmark, preferred call timing, etc."
                className="w-full px-3.5 py-2.5 rounded-[var(--radius-control)] border border-brand-border text-sm bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none"
              />
            </div>
          </section>

          {/* Section 3: Payment */}
          <section
            aria-labelledby="checkout-sec-payment"
            className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-brand-green text-white text-xs font-display font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <h2 id="checkout-sec-payment" className="font-display font-bold text-lg text-brand-ink">
                Payment Method
              </h2>
            </div>

            <div className="space-y-2.5" role="radiogroup" aria-label="Payment method">
              {/* Active default: Cash on Delivery */}
              <label className="flex items-start gap-3 p-4 rounded-[var(--radius-control)] border-2 border-brand-green bg-brand-green-tint/70 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === 'cod'}
                  onChange={() => updateField('paymentMethod', 'cod')}
                  className="mt-1 accent-brand-green"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-sm text-brand-ink">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-xs font-semibold text-brand-green-dark">Available</span>
                  </div>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Pay in cash at your doorstep when your sealed Mastertech parcel arrives.
                  </p>
                </div>
              </label>

              {/* Explicitly disabled Coming Soon placeholders */}
              {COMING_SOON_PAYMENTS.map((option) => (
                <div
                  key={option.id}
                  aria-disabled="true"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-subtle/60 opacity-70 cursor-not-allowed"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.id}
                      disabled
                      aria-label={`${option.label} (Coming soon)`}
                      className="cursor-not-allowed"
                    />
                    <span className="text-sm font-medium text-brand-muted">{option.label}</span>
                  </div>
                  <span className="text-xs font-medium text-brand-muted whitespace-nowrap">
                    Coming soon
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Submit Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 min-h-[50px] px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-display font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>{submitting ? 'Placing Order...' : 'Place Order (Cash on Delivery)'}</span>
            </button>

            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-5 py-3 rounded-[var(--radius-control)] border border-brand-green text-brand-green-dark hover:bg-brand-green-tint font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Place Order via WhatsApp</span>
            </a>
          </div>
        </form>

        {/* Order Summary Sidebar */}
        <aside
          aria-label="Checkout order summary"
          className="lg:col-span-5 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 space-y-5 lg:sticky lg:top-24"
        >
          <h2 className="font-display font-bold text-lg text-brand-ink">Order Summary</h2>

          <ul className="divide-y divide-brand-border">
            {items.map((item) => (
              <li key={item.key} className="py-3 first:pt-0 flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-brand-subtle border border-brand-border/80 shrink-0">
                  <ProductVisual
                    src={item.imageSrc}
                    alt={item.productName}
                    productName={item.productName}
                    variantLabel={item.variantLabel}
                    fallbackKind={item.fallbackKind}
                    swatchHex={item.swatchHex}
                    compact
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-sm text-brand-ink truncate">
                    {item.productName}
                  </p>
                  <p className="text-xs text-brand-muted truncate">
                    {item.variantLabel} × {item.quantity}
                  </p>
                </div>
                <span className="font-display font-semibold text-sm text-brand-ink tabular-nums shrink-0">
                  {formatPKR(item.unitPricePKR * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="pt-4 border-t border-brand-border space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-brand-muted">
              <dt>Subtotal</dt>
              <dd className="font-medium text-brand-ink tabular-nums">
                {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.subtotalPKR)}
              </dd>
            </div>
            <div className="flex items-center justify-between text-brand-muted">
              <dt>Flat COD Delivery</dt>
              <dd className="font-medium text-brand-ink tabular-nums">
                {formatPKR(totals.deliveryFeePKR)}
              </dd>
            </div>
            <div className="pt-3 border-t border-brand-border flex items-center justify-between font-display font-bold text-lg text-brand-ink">
              <dt>Total Payable on Delivery</dt>
              <dd className="tabular-nums">
                {totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.totalPKR)}
              </dd>
            </div>
          </dl>

          <div className="pt-2 border-t border-brand-border text-xs text-brand-muted flex items-start gap-2">
            <Lock className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Expected delivery: {STORE_CONFIG.expectedDeliveryWindow}. Our support desk at{' '}
              <span className="font-medium text-brand-ink tabular-nums">
                {STORE_CONFIG.primaryPhoneDisplay}
              </span>{' '}
              is available if you need to update your delivery address.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
