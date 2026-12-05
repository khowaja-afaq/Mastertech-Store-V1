import { ArrowRight, CheckCircle2, MessageCircle, PackageSearch, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { STORE_CONFIG } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { getOrderById } from '../lib/api';
import { buildWhatsAppUrl, formatPKR } from '../lib/format';
import type { Order } from '../types/order';

export function OrderConfirmationPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const stateOrder = (location.state as { order?: Order } | null)?.order;
  const orderIdParam = searchParams.get('orderId') ?? stateOrder?.orderId ?? '';

  const [order, setOrder] = useState<Order | undefined>(stateOrder);
  const [loading, setLoading] = useState(!stateOrder && Boolean(orderIdParam));

  usePageMeta({
    title: order ? `Order ${order.orderId} Confirmed — Mastertech` : 'Order Confirmation — Mastertech',
    description: 'Your Mastertech Cash on Delivery order has been placed successfully.',
  });

  useEffect(() => {
    if (stateOrder || !orderIdParam) return;
    let active = true;
    getOrderById(orderIdParam).then((found) => {
      if (active) {
        setOrder(found);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [orderIdParam, stateOrder]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-brand-muted">
        Loading your order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
          Order Details Not Found
        </h1>
        <p className="text-sm sm:text-base text-brand-muted mt-2">
          If you have an order ID, you can look it up on our Track Order page or contact us on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/track-order"
            className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-green text-white font-semibold text-sm inline-flex items-center"
          >
            Track Order
          </Link>
          <Link
            to="/shop"
            className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] border border-brand-border text-brand-ink font-semibold text-sm inline-flex items-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const supportWaUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Mastertech! I just placed order ${order.orderId} and would like to confirm delivery.`
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] overflow-hidden">
        {/* Top Green Confirmation Banner */}
        <div className="bg-brand-green text-white px-6 py-8 sm:px-8 text-center">
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold tracking-wide text-white/85">
            Thank You for Choosing {STORE_CONFIG.brandName}
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
            Your Order Has Been Placed
          </h1>
          <p className="mt-2 text-sm text-white/90">
            Order ID:{' '}
            <span
              data-testid="confirmed-order-id"
              className="font-mono font-bold bg-white/15 px-2.5 py-1 rounded-lg tracking-wide"
            >
              {order.orderId}
            </span>
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Expected Delivery & Customer Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-brand-canvas rounded-xl border border-brand-border p-4 text-sm">
            <div>
              <p className="text-xs font-semibold text-brand-green">Delivering To</p>
              <p className="font-display font-semibold text-brand-ink mt-1">
                {order.customer.fullName}
              </p>
              <p className="text-brand-muted tabular-nums">{order.customer.phone}</p>
              <p className="text-brand-muted mt-1">
                {order.delivery.address}, {order.delivery.city}, {order.delivery.province}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-green">Delivery &amp; Payment</p>
              <p className="font-medium text-brand-ink mt-1">Cash on Delivery (COD)</p>
              <p className="text-brand-muted mt-0.5">
                Expected delivery: {order.expectedDeliveryWindow}
              </p>
              <p className="text-brand-muted mt-0.5">Status: {order.status}</p>
            </div>
          </div>

          {/* Itemized Summary */}
          <div>
            <h2 className="font-display font-bold text-base text-brand-ink mb-3">
              Items Ordered
            </h2>
            <ul className="divide-y divide-brand-border text-sm">
              {order.items.map((item) => (
                <li key={item.key} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-brand-ink">{item.productName}</p>
                    <p className="text-xs text-brand-muted">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-display font-semibold text-brand-ink tabular-nums">
                    {formatPKR(item.unitPricePKR * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 pt-4 border-t border-brand-border space-y-2 text-sm">
              <div className="flex justify-between text-brand-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">
                  {order.totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(order.totals.subtotalPKR)}
                </dd>
              </div>
              <div className="flex justify-between text-brand-muted">
                <dt>Flat COD Delivery</dt>
                <dd className="tabular-nums">{formatPKR(order.totals.deliveryFeePKR)}</dd>
              </div>
              <div className="flex justify-between font-display font-bold text-base text-brand-ink pt-2 border-t border-brand-border">
                <dt>Total Payable on Delivery</dt>
                <dd className="tabular-nums">
                  {order.totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(order.totals.totalPKR)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Support Box */}
          <div className="rounded-xl bg-brand-green-tint border border-brand-green/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div>
              <p className="font-display font-semibold text-brand-ink">Need to update your order?</p>
              <p className="text-xs text-brand-muted mt-0.5 tabular-nums">
                Call or WhatsApp {STORE_CONFIG.primaryPhoneDisplay} · {STORE_CONFIG.secondaryPhoneDisplay}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={supportWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3.5 py-2 rounded-lg bg-brand-green text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-brand-green-dark transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
              <a
                href={`tel:+${STORE_CONFIG.primaryPhoneRaw}`}
                className="min-h-[38px] px-3 py-2 rounded-lg border border-brand-green/30 text-brand-green-dark text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-white transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* Primary Next Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to={`/track-order?id=${encodeURIComponent(order.orderId)}`}
              className="flex-1 min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <PackageSearch className="w-4 h-4" aria-hidden="true" />
              <span>Track This Order</span>
            </Link>
            <Link
              to="/shop"
              className="flex-1 min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] border border-brand-border hover:border-brand-green text-brand-ink font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
