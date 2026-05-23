import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  weight: string;
  isSubscription: boolean;
  subscriptionPlan?: '3-month' | '1-year';
  subscriptionDiscount?: number;
}

export interface DeliverySlot {
  date: string;
  timeSlot: string;
}

interface CartContextType {
  items: CartItem[];
  deliverySlot: DeliverySlot | null;
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setDeliverySlot: (slot: DeliverySlot | null) => void;
  totalItems: number;
  totalPrice: number;
  subscriptionTotal: number;
}

const CartContext = createContext<CartContextType>({
  items: [],
  deliverySlot: null,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  setDeliverySlot: () => {},
  totalItems: 0,
  totalPrice: 0,
  subscriptionTotal: 0,
});

const CART_STORAGE_KEY = 'petmama_cart';
const DELIVERY_STORAGE_KEY = 'petmama_delivery';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  });

  const [deliverySlot, setDeliverySlotState] = useState<DeliverySlot | null>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(DELIVERY_STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return null;
        }
      }
    }
    return null;
  });

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Persist delivery slot to localStorage
  useEffect(() => {
    if (deliverySlot) {
      localStorage.setItem(DELIVERY_STORAGE_KEY, JSON.stringify(deliverySlot));
    } else {
      localStorage.removeItem(DELIVERY_STORAGE_KEY);
    }
  }, [deliverySlot]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId && i.isSubscription === item.isSubscription);
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId && i.isSubscription === item.isSubscription
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  };

  const clearCart = () => {
    setItems([]);
    setDeliverySlotState(null);
    localStorage.removeItem(CART_STORAGE_KEY);
    localStorage.removeItem(DELIVERY_STORAGE_KEY);
  };

  const setDeliverySlot = (slot: DeliverySlot | null) => {
    setDeliverySlotState(slot);
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => {
    const price = i.isSubscription && i.subscriptionDiscount
      ? i.price * (1 - i.subscriptionDiscount)
      : i.price;
    return sum + price * i.quantity;
  }, 0);
  const subscriptionTotal = items
    .filter((i) => i.isSubscription)
    .reduce((sum, i) => sum + (i.price * (1 - (i.subscriptionDiscount || 0)) * i.quantity), 0);

  return (
    <CartContext.Provider
      value={{
        items,
        deliverySlot,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        setDeliverySlot,
        totalItems,
        totalPrice,
        subscriptionTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
