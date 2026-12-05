import { CheckCircle2, MessageCircle, PackageSearch, Search, Truck } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { STORE_CONFIG } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { DEMO_TRACKABLE_ORDER, getOrderById, getRecentOrders } from '../lib/api';
import { buildWhatsAppUrl, formatPKR } from '../lib/format';
import type { Order, OrderStatus } from '../types/order';

const ORDER_STEPS: OrderStatus[] = [
  'Order Placed',
  'Confirmed by Call/WhatsApp',
  'Packed at Factory Warehouse',
  'Dispatched',
  'Delivered',
];

export function TrackOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') ?? '';

  const [queryId, setQueryId] = useState(initialId);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  usePageMeta({
    title: 'Track Your Order — Mastertech Store',
    description: 'Check the status of your Mastertech Cash on Delivery order using your Order ID.',
  });

  const lookupOrder = async (orderIdToLookup: string) => {
    const clean = orderIdToLookup.trim();
    if (!clean) return;
    setLoading(true);
    setSearched(true);
    const result = await getOrderById(clean);
    setFoundOrder(result ?? null);
    setLoading(false);
  };

  useEffect(() => {
    getRecentOrders().then(setRecentOrders);
  }, []);

  useEffect(() => {
    if (initialId) {
      setQueryId(initialId);
      lookupOrder(initialId);
    }
  }, [initialId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = queryId.trim();
    if (!clean) return;
    setSearchParams({ id: clean });
    lookupOrder(clean);
  };

  const activeStepIndex = foundOrder ? ORDER_STEPS.indexOf(foundOrder.status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-brand-green-tint text-brand-green flex items-center justify-center mx-auto mb-3">
          <PackageSearch className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink">
          Track Your Order
        </h1>
        <p className="text-sm sm:text-base text-brand-muted">
          Enter your Mastertech Order ID (for example,{' '}
          <button
            type="button"
            onClick={() => {
              setQueryId(DEMO_TRACKABLE_ORDER.orderId);
              setSearchParams({ id: DEMO_TRACKABLE_ORDER.orderId });
              lookupOrder(DEMO_TRACKABLE_ORDER.orderId);
            }}
            className="font-mono font-semibold text-brand-green underline hover:text-brand-green-dark cursor-pointer"
          >
            {DEMO_TRACKABLE_ORDER.orderId}
          </button>
          ) to view your order status.
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-5 sm:p-6 flex flex-col sm:flex-row gap-3"
      >
        <div className="flex-1 relative">
          <label htmlFor="track-order-input" className="sr-only">
            Order ID
          </label>
          <Search
            className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="track-order-input"
            type="text"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            placeholder="Enter Order ID (e.g., MT-2026-123456)"
            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas focus:bg-brand-surface focus:border-brand-green focus:outline-none text-sm font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="min-h-[46px] px-6 py-2.5 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          {loading ? 'Searching...' : 'Track Order'}
        </button>
      </form>

      {/* Recent orders placed on this device */}
      {recentOrders.length > 0 && !foundOrder && (
        <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-5">
          <h2 className="font-display font-semibold text-sm text-brand-ink mb-3">
            Your Recent Orders on This Device
          </h2>
          <div className="flex flex-wrap gap-2">
            {recentOrders.slice(0, 5).map((ord) => (
              <button
                key={ord.orderId}
                type="button"
                onClick={() => {
                  setQueryId(ord.orderId);
                  setSearchParams({ id: ord.orderId });
                  lookupOrder(ord.orderId);
                }}
                className="px-3.5 py-2 rounded-xl border border-brand-border bg-brand-canvas hover:border-brand-green text-xs font-mono font-semibold text-brand-ink cursor-pointer"
              >
                {ord.orderId} · {formatPKR(ord.totals.totalPKR)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search Result */}
      {searched && !loading && (
        foundOrder ? (
          <section
            aria-label="Order tracking details"
            className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-brand-border">
              <div>
                <p className="text-xs text-brand-muted">Order ID</p>
                <h2
                  data-testid="tracked-order-id"
                  className="font-mono font-bold text-xl text-brand-ink"
                >
                  {foundOrder.orderId}
                </h2>
              </div>
              <div className="text-sm sm:text-right">
                <p className="font-display font-semibold text-brand-green flex items-center sm:justify-end gap-1.5">
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>{foundOrder.status}</span>
                </p>
                <p className="text-xs text-brand-muted mt-0.5">
                  Expected: {foundOrder.expectedDeliveryWindow}
                </p>
              </div>
            </div>

            {/* Progress Timeline */}
            <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {ORDER_STEPS.map((step, idx) => {
                const completed = idx <= activeStepIndex;
                return (
                  <li
                    key={step}
                    className={`p-3 rounded-xl border text-xs ${
                      completed
                        ? 'bg-brand-green-tint border-brand-green/30 text-brand-green-dark font-semibold'
                        : 'bg-brand-canvas border-brand-border text-brand-muted'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          completed ? 'text-brand-green' : 'text-brand-border'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Step {idx + 1}</span>
                    </div>
                    <p className="leading-snug">{step}</p>
                  </li>
                );
              })}
            </ol>

            {/* Details & Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-brand-canvas rounded-xl border border-brand-border p-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-brand-green">Recipient</p>
                <p className="font-semibold text-brand-ink mt-1">{foundOrder.customer.fullName}</p>
                <p className="text-brand-muted tabular-nums">{foundOrder.customer.phone}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-green">Destination</p>
                <p className="text-brand-ink mt-1">
                  {foundOrder.delivery.address}, {foundOrder.delivery.city},{' '}
                  {foundOrder.delivery.province}
                </p>
              </div>
            </div>

            <ul className="divide-y divide-brand-border text-sm">
              {foundOrder.items.map((item) => (
                <li key={item.key} className="py-2.5 flex items-center justify-between gap-4">
                  <span>
                    <strong className="text-brand-ink">{item.productName}</strong>{' '}
                    <span className="text-brand-muted">
                      ({item.variantLabel}) × {item.quantity}
                    </span>
                  </span>
                  <span className="font-semibold text-brand-ink tabular-nums">
                    {formatPKR(item.unitPricePKR * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-brand-border flex items-center justify-between font-display font-bold text-base">
              <span>Cash on Delivery Total</span>
              <span className="tabular-nums">{formatPKR(foundOrder.totals.totalPKR)}</span>
            </div>
          </section>
        ) : (
          <div
            role="status"
            className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-8 text-center space-y-3"
          >
            <h2 className="font-display font-bold text-lg text-brand-ink">
              Order &ldquo;{queryId}&rdquo; Not Found
            </h2>
            <p className="text-sm text-brand-muted max-w-md mx-auto">
              This demo storefront stores orders locally in your browser. If you placed an order on
              WhatsApp or another device, message our support team with your order number for a live
              dispatch update.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum Mastertech! Please share the tracking status for my order ID: ${queryId}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Check Status on WhatsApp ({STORE_CONFIG.primaryPhoneDisplay})</span>
              </a>
            </div>
          </div>
        )
      )}
    </div>
  );
}
