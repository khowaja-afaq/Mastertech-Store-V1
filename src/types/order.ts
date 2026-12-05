import type { CartItem, CartTotals } from './cart';

export type PaymentMethodId = 'cod' | 'jazzcash' | 'easypaisa' | 'card';

export type OrderStatus =
  | 'Order Placed'
  | 'Confirmed by Call/WhatsApp'
  | 'Packed at Factory Warehouse'
  | 'Dispatched'
  | 'Delivered';

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  notes: string;
  paymentMethod: PaymentMethodId;
}

export interface CheckoutValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  province?: string;
}

export interface Order {
  orderId: string;
  createdAt: string;
  status: OrderStatus;
  expectedDeliveryWindow: string;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
  };
  delivery: {
    address: string;
    city: string;
    province: string;
    notes?: string;
  };
  paymentMethod: PaymentMethodId;
  items: CartItem[];
  totals: CartTotals;
}
