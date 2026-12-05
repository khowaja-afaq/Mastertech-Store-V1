import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, STORE_CONFIG } from '../data/products';
import {
  buildOrderWhatsAppUrl,
  buildProductWhatsAppUrl,
  formatPKR,
  generateOrderId,
  getVariantPricePKR,
  validateCheckoutForm,
  validatePakistaniPhone,
} from './format';
import { calculateCartTotals, cartReducer, INITIAL_CART_STATE, makeCartItemKey } from './cartReducer';
import { filterAndSortProducts, getAvailableBulbColors } from './catalog';

test('formatPKR formats positive amounts and handles zero as Price on request', () => {
  assert.equal(formatPKR(1250), 'Rs. 1,250');
  assert.equal(formatPKR(350), 'Rs. 350');
  assert.equal(formatPKR(0), 'Price on request');
  assert.equal(formatPKR(-50), 'Price on request');
});

test('validatePakistaniPhone accepts standard 03xx and +92 3xx formats and rejects invalid numbers', () => {
  const local = validatePakistaniPhone('0323 2777786');
  assert.equal(local.valid, true);
  assert.equal(local.normalized, '+92 323 2777786');

  const intl = validatePakistaniPhone('+92-333-4005907');
  assert.equal(intl.valid, true);
  assert.equal(intl.normalized, '+92 333 4005907');

  const compact = validatePakistaniPhone('03001234567');
  assert.equal(compact.valid, true);
  assert.equal(compact.normalized, '+92 300 1234567');

  assert.equal(validatePakistaniPhone('12345').valid, false);
  assert.equal(validatePakistaniPhone('+1 555 234 5678').valid, false);
  assert.equal(validatePakistaniPhone('').valid, false);
});

test('validateCheckoutForm enforces required Pakistani delivery fields and optional email format', () => {
  const emptyErrors = validateCheckoutForm({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    province: '',
    notes: '',
    paymentMethod: 'cod',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.city);
  assert.ok(emptyErrors.province);
  assert.equal(emptyErrors.email, undefined);

  const badEmailErrors = validateCheckoutForm({
    fullName: 'Ali Raza',
    phone: '03232777786',
    email: 'not-an-email',
    address: 'House 22, Street 5, Johar Town',
    city: 'Lahore',
    province: 'Punjab',
    notes: '',
    paymentMethod: 'cod',
  });
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.phone, undefined);

  const validErrors = validateCheckoutForm({
    fullName: 'Ali Raza',
    phone: '+92 323 2777786',
    email: 'ali@example.com',
    address: 'House 22, Street 5, Johar Town',
    city: 'Lahore',
    province: 'Punjab',
    notes: 'Ring bell twice',
    paymentMethod: 'cod',
  });
  assert.deepEqual(validErrors, {});
});

test('cartReducer handles adding, merging variants, updating quantity, removing, and clearing', () => {
  const insectKiller = PRODUCTS[0];
  const plugIn = insectKiller.variants[0];
  const standing = insectKiller.variants[1];

  let state = cartReducer(INITIAL_CART_STATE, {
    type: 'ADD_ITEM',
    payload: {
      productId: insectKiller.id,
      productSlug: insectKiller.slug,
      productName: insectKiller.name,
      category: insectKiller.category,
      variantId: plugIn.id,
      variantLabel: plugIn.label,
      variantSku: plugIn.sku,
      unitPricePKR: getVariantPricePKR(insectKiller, plugIn),
      quantity: 1,
      imageSrc: insectKiller.images[0].src,
      fallbackKind: 'insect-plugin',
    },
  });
  assert.equal(state.items.length, 1);
  assert.equal(state.items[0].quantity, 1);

  // Adding same variant increments quantity
  state = cartReducer(state, {
    type: 'ADD_ITEM',
    payload: {
      productId: insectKiller.id,
      productSlug: insectKiller.slug,
      productName: insectKiller.name,
      category: insectKiller.category,
      variantId: plugIn.id,
      variantLabel: plugIn.label,
      variantSku: plugIn.sku,
      unitPricePKR: getVariantPricePKR(insectKiller, plugIn),
      quantity: 2,
      imageSrc: insectKiller.images[0].src,
      fallbackKind: 'insect-plugin',
    },
  });
  assert.equal(state.items.length, 1);
  assert.equal(state.items[0].quantity, 3);

  // Adding second variant creates separate line item
  state = cartReducer(state, {
    type: 'ADD_ITEM',
    payload: {
      productId: insectKiller.id,
      productSlug: insectKiller.slug,
      productName: insectKiller.name,
      category: insectKiller.category,
      variantId: standing.id,
      variantLabel: standing.label,
      variantSku: standing.sku,
      unitPricePKR: getVariantPricePKR(insectKiller, standing),
      quantity: 1,
      imageSrc: insectKiller.images[1].src,
      fallbackKind: 'insect-standing',
    },
  });
  assert.equal(state.items.length, 2);

  const totals = calculateCartTotals(state.items, 250);
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotalPKR, 1450 * 3 + 1850);
  assert.equal(totals.deliveryFeePKR, 250);
  assert.equal(totals.totalPKR, 1450 * 3 + 1850 + 250);

  // Update quantity to 0 removes item
  const plugKey = makeCartItemKey(insectKiller.id, plugIn.id);
  state = cartReducer(state, { type: 'UPDATE_QUANTITY', payload: { key: plugKey, quantity: 0 } });
  assert.equal(state.items.length, 1);

  // Clear cart resets cleanly
  state = cartReducer(state, { type: 'CLEAR_CART' });
  assert.equal(state.items.length, 0);
  assert.equal(calculateCartTotals(state.items).totalPKR, 0);
});

test('filterAndSortProducts filters by category, color, price, search query, and sorts cleanly', () => {
  assert.equal(filterAndSortProducts(PRODUCTS, { category: 'insect-killers' }).length, 1);
  assert.equal(filterAndSortProducts(PRODUCTS, { category: 'led-bulbs' }).length, 1);
  assert.equal(filterAndSortProducts(PRODUCTS, { color: 'Golden' }).length, 1);
  assert.equal(filterAndSortProducts(PRODUCTS, { color: 'Golden', category: 'insect-killers' }).length, 0);
  assert.equal(filterAndSortProducts(PRODUCTS, { searchQuery: 'mosquito' }).length, 1);
  assert.equal(filterAndSortProducts(PRODUCTS, { maxPrice: 500 }).length, 1);

  const asc = filterAndSortProducts(PRODUCTS, { sortBy: 'price-asc' });
  assert.equal(asc[0].slug, 'cheetah-smd-energy-saving-bulb');
  const desc = filterAndSortProducts(PRODUCTS, { sortBy: 'price-desc' });
  assert.equal(desc[0].slug, 'cheetah-insect-killer');

  const colors = getAvailableBulbColors(PRODUCTS);
  assert.equal(colors.length, 5);
});

test('WhatsApp helpers and order ID generator produce expected formats', () => {
  const productUrl = buildProductWhatsAppUrl('Cheetah Insect Killer', 'Standing Lamp Type', 2);
  assert.ok(productUrl.startsWith(`https://wa.me/${STORE_CONFIG.primaryPhoneRaw}?text=`));
  assert.ok(decodeURIComponent(productUrl).includes('Cheetah Insect Killer (Standing Lamp Type) x2'));

  const orderId = generateOrderId(2026, () => 0.5);
  assert.match(orderId, /^MT-2026-\d{6}$/);

  const orderWa = buildOrderWhatsAppUrl(
    [
      {
        key: 'a::b',
        productId: 'a',
        productSlug: 'a',
        productName: 'Cheetah SMD Energy Saving Bulb',
        category: 'led-bulbs',
        variantId: 'b',
        variantLabel: 'Golden',
        variantSku: 'MT-CH-LED-GLD',
        unitPricePKR: 350,
        quantity: 2,
        imageSrc: '',
        fallbackKind: 'bulb-color',
      },
    ],
    { itemCount: 2, subtotalPKR: 700, deliveryFeePKR: 250, totalPKR: 950, hasPriceOnRequest: false },
    { fullName: 'Sara Khan', city: 'Karachi', province: 'Sindh' }
  );
  const decoded = decodeURIComponent(orderWa);
  assert.ok(decoded.includes('Cheetah SMD Energy Saving Bulb (Golden) x2'));
  assert.ok(decoded.includes('Sara Khan'));
});
