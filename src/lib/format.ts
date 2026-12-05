import { STORE_CONFIG } from '../data/products';
import type { CartItem, CartTotals } from '../types/cart';
import type { CheckoutFormData, CheckoutValidationErrors } from '../types/order';
import type { Product, Variant } from '../types/product';

/**
 * Formats an integer PKR price in Pakistani retail format ("Rs. 1,250").
 * If price <= 0, returns "Price on request" so placeholder-zero products display cleanly.
 */
export function formatPKR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Price on request';
  }
  const formatted = Math.round(amount).toLocaleString('en-PK');
  return `${STORE_CONFIG.currencySymbol} ${formatted}`;
}

/**
 * Computes effective unit price for a product + selected variant.
 */
export function getVariantPricePKR(product: Product, variant?: Variant): number {
  if (product.basePricePKR <= 0) {
    return 0;
  }
  const delta = variant?.priceDeltaPKR ?? 0;
  return Math.max(0, product.basePricePKR + delta);
}

/**
 * Validates Pakistani mobile numbers in common user formats:
 * - 03XX-XXXXXXX / 03XXXXXXXXX (11 digits starting with 03)
 * - +923XXXXXXXXX / 923XXXXXXXXX / 00923XXXXXXXXX (with optional spaces or hyphens)
 */
export function validatePakistaniPhone(raw: string): { valid: boolean; normalized: string; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, normalized: '', error: 'Phone number is required.' };
  }

  const cleaned = trimmed.replace(/[\s\-()]/g, '');

  // Match 03XXXXXXXXX (11 digits)
  if (/^03\d{9}$/.test(cleaned)) {
    const normalized = `+92 ${cleaned.slice(1, 4)} ${cleaned.slice(4)}`;
    return { valid: true, normalized };
  }

  // Match +923XXXXXXXXX or 923XXXXXXXXX or 00923XXXXXXXXX
  const intlMatch = cleaned.match(/^(?:\+?92|0092)(3\d{9})$/);
  if (intlMatch) {
    const local = intlMatch[1];
    const normalized = `+92 ${local.slice(0, 3)} ${local.slice(3)}`;
    return { valid: true, normalized };
  }

  return {
    valid: false,
    normalized: trimmed,
    error: 'Enter a valid Pakistani mobile number (e.g., 0323 2777786 or +92 323 2777786).',
  };
}

/**
 * Validates the single-page checkout form fields.
 */
export function validateCheckoutForm(data: CheckoutFormData): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneCheck = validatePakistaniPhone(data.phone);
  if (!phoneCheck.valid) {
    errors.phone = phoneCheck.error;
  }

  if (data.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address or leave it blank.';
    }
  }

  if (!data.address.trim() || data.address.trim().length < 8) {
    errors.address = 'Please provide your complete street / house delivery address.';
  }

  if (!data.city.trim()) {
    errors.city = 'Please select your city.';
  }

  if (!data.province.trim()) {
    errors.province = 'Please select your province.';
  }

  return errors;
}

/**
 * Builds a wa.me link with an encoded prefilled message.
 */
export function buildWhatsAppUrl(message: string, phoneRaw = STORE_CONFIG.primaryPhoneRaw): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneRaw}?text=${encoded}`;
}

/**
 * Builds a product-specific WhatsApp order URL.
 */
export function buildProductWhatsAppUrl(productName: string, variantLabel?: string, quantity = 1): string {
  const variantPart = variantLabel ? ` (${variantLabel})` : '';
  const qtyPart = quantity > 1 ? ` x${quantity}` : '';
  const message = `Assalam-o-Alaikum Mastertech! I would like to order: ${productName}${variantPart}${qtyPart}. Please share confirmation and delivery details.`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a complete checkout order summary WhatsApp URL.
 */
export function buildOrderWhatsAppUrl(
  items: CartItem[],
  totals: CartTotals,
  customer?: Partial<CheckoutFormData>
): string {
  const lines: string[] = ['Assalam-o-Alaikum Mastertech! I would like to place a Cash on Delivery order:', ''];
  for (const item of items) {
    const linePrice = item.unitPricePKR > 0 ? formatPKR(item.unitPricePKR * item.quantity) : 'Price on request';
    lines.push(`- ${item.productName} (${item.variantLabel}) x${item.quantity} — ${linePrice}`);
  }
  lines.push('');
  lines.push(`Subtotal: ${totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.subtotalPKR)}`);
  lines.push(`Delivery: ${formatPKR(totals.deliveryFeePKR)}`);
  lines.push(`Estimated Total: ${totals.hasPriceOnRequest ? 'To be confirmed' : formatPKR(totals.totalPKR)}`);

  if (customer?.fullName || customer?.phone || customer?.address || customer?.city) {
    lines.push('');
    lines.push('Customer Details:');
    if (customer.fullName?.trim()) lines.push(`Name: ${customer.fullName.trim()}`);
    if (customer.phone?.trim()) lines.push(`Phone: ${customer.phone.trim()}`);
    if (customer.address?.trim()) lines.push(`Address: ${customer.address.trim()}`);
    if (customer.city?.trim()) {
      lines.push(`City: ${customer.city.trim()}${customer.province ? `, ${customer.province}` : ''}`);
    }
    if (customer.notes?.trim()) lines.push(`Notes: ${customer.notes.trim()}`);
  }

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generates a readable Mastertech order ID (e.g., MT-2026-482913).
 */
export function generateOrderId(year = new Date().getFullYear(), randomSource: () => number = Math.random): string {
  const num = Math.floor(100000 + randomSource() * 900000);
  return `MT-${year}-${num}`;
}
