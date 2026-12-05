import type { ProductCategorySlug } from './product';

export interface CartItem {
  /** Composite key: `${productId}::${variantId}` */
  key: string;
  productId: string;
  productSlug: string;
  productName: string;
  category: ProductCategorySlug;
  variantId: string;
  variantLabel: string;
  variantSku: string;
  swatchHex?: string;
  unitPricePKR: number;
  quantity: number;
  imageSrc: string;
  fallbackKind: 'insect-plugin' | 'insect-standing' | 'bulb-color' | 'poster';
}

export interface CartState {
  items: CartItem[];
  /**
   * EXTENSION POINT: Discount codes / coupons
   * Add `couponCode?: string; discountPKR?: number;` here when promotions are introduced.
   */
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'key'> }
  | { type: 'REMOVE_ITEM'; payload: { key: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { key: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartState };

export interface CartTotals {
  itemCount: number;
  subtotalPKR: number;
  deliveryFeePKR: number;
  totalPKR: number;
  hasPriceOnRequest: boolean;
}
