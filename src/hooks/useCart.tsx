import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { calculateCartTotals, cartReducer, INITIAL_CART_STATE } from '../lib/cartReducer';
import { getVariantPricePKR } from '../lib/format';
import type { CartItem, CartState, CartTotals } from '../types/cart';
import type { Product, Variant } from '../types/product';

const CART_STORAGE_KEY = 'mastertech_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant: Variant, quantity?: number, shouldOpenDrawer?: boolean) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartState {
  if (typeof window === 'undefined') return INITIAL_CART_STATE;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART_STATE;
    const parsed = JSON.parse(raw) as CartState;
    if (parsed && Array.isArray(parsed.items)) {
      return { items: parsed.items };
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_CART_STATE;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const totals = useMemo(() => calculateCartTotals(state.items), [state.items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: Product, variant: Variant, quantity = 1, shouldOpenDrawer = true) => {
      const matchingImage =
        product.images.find((img) => img.variantId === variant.id) ?? product.images[0];

      dispatch({
        type: 'ADD_ITEM',
        payload: {
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          category: product.category,
          variantId: variant.id,
          variantLabel: variant.label,
          variantSku: variant.sku,
          swatchHex: variant.swatchHex,
          unitPricePKR: getVariantPricePKR(product, variant),
          quantity,
          imageSrc: variant.imagePath ?? matchingImage?.src ?? '',
          fallbackKind:
            matchingImage?.fallbackKind ??
            (product.category === 'led-bulbs' ? 'bulb-color' : 'insect-plugin'),
        },
      });

      if (shouldOpenDrawer) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { key } });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { key, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      totals,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [state.items, totals, isDrawerOpen, openDrawer, closeDrawer, addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
