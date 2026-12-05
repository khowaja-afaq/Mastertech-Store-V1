import { CATEGORIES, PRODUCTS, STORE_CONFIG } from '../data/products';
import type { CartItem, CartTotals } from '../types/cart';
import type { CheckoutFormData, Order } from '../types/order';
import type { CategoryInfo, Product, ProductCategorySlug, ProductFilterOptions } from '../types/product';
import { filterAndSortProducts } from './catalog';
import { generateOrderId, validatePakistaniPhone } from './format';

/**
 * THIN DATA-ACCESS LAYER (src/lib/api.ts)
 *
 * All components consume data strictly through this module rather than importing
 * `src/data/products.ts` directly for catalog/order queries.
 *
 * EXTENSION POINT — BACKEND INTEGRATION:
 * Replace the body of each async function below with `fetch('/api/...')` calls
 * (e.g., GET /api/products, POST /api/orders, GET /api/orders/:id) without changing
 * any React page or component signatures.
 *
 * EXTENSION POINT — INVENTORY SYNC / ADMIN / AUTH / PAYMENT GATEWAYS:
 * - Inventory sync: return live stock levels from GET /api/products/:slug
 * - Payment gateways (JazzCash / Easypaisa / Card): call POST /api/payments/initiate
 *   inside `createOrder` before redirecting to confirmation.
 * - User accounts: pass Authorization header on `createOrder` and `getRecentOrders`.
 */

const ORDERS_STORAGE_KEY = 'mastertech_orders_v1';

/** Sample mock order so customers can immediately test /track-order UI */
export const DEMO_TRACKABLE_ORDER: Order = {
  orderId: 'MT-2026-DEMO01',
  createdAt: '2026-11-28T09:30:00.000Z',
  status: 'Dispatched',
  expectedDeliveryWindow: STORE_CONFIG.expectedDeliveryWindow,
  customer: {
    fullName: 'Muhammad Bilal',
    phone: '+92 323 2777786',
  },
  delivery: {
    address: 'House 14-B, Block C, Model Town',
    city: 'Lahore',
    province: 'Punjab',
    notes: 'Call before delivery',
  },
  paymentMethod: 'cod',
  items: [
    {
      key: 'prod-cheetah-insect-killer::ik-plugin',
      productId: 'prod-cheetah-insect-killer',
      productSlug: 'cheetah-insect-killer',
      productName: 'Cheetah Insect Killer',
      category: 'insect-killers',
      variantId: 'ik-plugin',
      variantLabel: 'Plug-in Bulb Type',
      variantSku: 'MT-CH-IK-PLUG',
      unitPricePKR: 1450,
      quantity: 1,
      imageSrc: '/products/cheetah-insect-killer/plug-in-main.jpg',
      fallbackKind: 'insect-plugin',
    },
    {
      key: 'prod-cheetah-smd-led-bulb::bulb-white',
      productId: 'prod-cheetah-smd-led-bulb',
      productSlug: 'cheetah-smd-energy-saving-bulb',
      productName: 'Cheetah SMD Energy Saving Bulb',
      category: 'led-bulbs',
      variantId: 'bulb-white',
      variantLabel: 'White',
      variantSku: 'MT-CH-LED-WHT',
      swatchHex: '#F4F6F8',
      unitPricePKR: 350,
      quantity: 2,
      imageSrc: '/products/cheetah-smd-energy-saving-bulb/bulb-white.jpg',
      fallbackKind: 'bulb-color',
    },
  ],
  totals: {
    itemCount: 3,
    subtotalPKR: 2150,
    deliveryFeePKR: STORE_CONFIG.flatDeliveryFeePKR,
    totalPKR: 2150 + STORE_CONFIG.flatDeliveryFeePKR,
    hasPriceOnRequest: false,
  },
};

function readStoredOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

function writeStoredOrders(orders: Order[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export async function getCategories(): Promise<CategoryInfo[]> {
  return CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<CategoryInfo | undefined> {
  return CATEGORIES.find((c) => c.slug === slug);
}

export async function getProducts(options: ProductFilterOptions = {}): Promise<Product[]> {
  return filterAndSortProducts(PRODUCTS, options);
}

export async function getProductsByCategory(
  slug: ProductCategorySlug,
  options: Omit<ProductFilterOptions, 'category'> = {}
): Promise<Product[]> {
  return filterAndSortProducts(PRODUCTS, { ...options, category: slug });
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.slug === slug);
}

export async function getRelatedProducts(currentSlug: string): Promise<Product[]> {
  return PRODUCTS.filter((p) => p.slug !== currentSlug);
}

export async function createOrder(
  form: CheckoutFormData,
  items: CartItem[],
  totals: CartTotals
): Promise<Order> {
  const phoneNormalized = validatePakistaniPhone(form.phone).normalized;
  const order: Order = {
    orderId: generateOrderId(),
    createdAt: new Date().toISOString(),
    status: 'Order Placed',
    expectedDeliveryWindow: STORE_CONFIG.expectedDeliveryWindow,
    customer: {
      fullName: form.fullName.trim(),
      phone: phoneNormalized,
      email: form.email.trim() || undefined,
    },
    delivery: {
      address: form.address.trim(),
      city: form.city.trim(),
      province: form.province.trim(),
      notes: form.notes.trim() || undefined,
    },
    paymentMethod: form.paymentMethod,
    items,
    totals,
  };

  const existing = readStoredOrders();
  writeStoredOrders([order, ...existing]);
  return order;
}

export async function getOrderById(orderId: string): Promise<Order | undefined> {
  const normalized = orderId.trim().toUpperCase();
  if (!normalized) return undefined;

  const stored = readStoredOrders();
  const match = stored.find((o) => o.orderId.toUpperCase() === normalized);
  if (match) return match;

  if (normalized === DEMO_TRACKABLE_ORDER.orderId) {
    return DEMO_TRACKABLE_ORDER;
  }

  return undefined;
}

export async function getRecentOrders(): Promise<Order[]> {
  return readStoredOrders();
}
