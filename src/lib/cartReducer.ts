import { STORE_CONFIG } from '../data/products';
import type { CartAction, CartItem, CartState, CartTotals } from '../types/cart';

export function makeCartItemKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

export const INITIAL_CART_STATE: CartState = {
  items: [],
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE': {
      return {
        items: Array.isArray(action.payload.items) ? action.payload.items : [],
      };
    }

    case 'ADD_ITEM': {
      const qtyToAdd = Math.max(1, Math.floor(action.payload.quantity));
      const key = makeCartItemKey(action.payload.productId, action.payload.variantId);
      const existingIndex = state.items.findIndex((item) => item.key === key);

      if (existingIndex >= 0) {
        const updated = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(99, item.quantity + qtyToAdd) }
            : item
        );
        return { ...state, items: updated };
      }

      const newItem: CartItem = {
        ...action.payload,
        key,
        quantity: Math.min(99, qtyToAdd),
      };
      return { ...state, items: [...state.items, newItem] };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.payload.key),
      };
    }

    case 'UPDATE_QUANTITY': {
      const nextQty = Math.floor(action.payload.quantity);
      if (nextQty <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.key !== action.payload.key),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === action.payload.key
            ? { ...item, quantity: Math.min(99, nextQty) }
            : item
        ),
      };
    }

    case 'CLEAR_CART': {
      return INITIAL_CART_STATE;
    }

    default:
      return state;
  }
}

export function calculateCartTotals(
  items: CartItem[],
  flatDeliveryFeePKR = STORE_CONFIG.flatDeliveryFeePKR
): CartTotals {
  let itemCount = 0;
  let subtotalPKR = 0;
  let hasPriceOnRequest = false;

  for (const item of items) {
    itemCount += item.quantity;
    if (item.unitPricePKR <= 0) {
      hasPriceOnRequest = true;
    } else {
      subtotalPKR += item.unitPricePKR * item.quantity;
    }
  }

  const deliveryFeePKR = items.length > 0 ? flatDeliveryFeePKR : 0;
  const totalPKR = subtotalPKR + deliveryFeePKR;

  return {
    itemCount,
    subtotalPKR,
    deliveryFeePKR,
    totalPKR,
    hasPriceOnRequest,
  };
}
