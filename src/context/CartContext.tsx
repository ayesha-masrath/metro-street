import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, OrderableItem } from "../types/Types";

interface CartContextValue {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  isCartOpen: boolean;
  specialInstructions: string;
  successMessage: string | null;
  addToCart: (item: OrderableItem) => void;
  decreaseQuantity: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setSpecialInstructions: (value: string) => void;
}

const CART_STORAGE_KEY = "metro-street-cart";
const INSTRUCTIONS_STORAGE_KEY = "metro-street-cart-instructions";

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function readStoredInstructions(): string {
  if (typeof window === "undefined") {
    return "";
  }

  return window.localStorage.getItem(INSTRUCTIONS_STORAGE_KEY) ?? "";
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(readStoredCart);
  const [specialInstructions, setSpecialInstructionsState] = useState<string>(readStoredInstructions);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.localStorage.setItem(INSTRUCTIONS_STORAGE_KEY, specialInstructions);
  }, [specialInstructions]);

  useEffect(() => {
    if (!successMessage) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setSuccessMessage(null), 1800);
    return () => window.clearTimeout(timeout);
  }, [successMessage]);

  const addToCart = useCallback((item: OrderableItem) => {
    setCartItems((currentItems) => {
      const existing = currentItems.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return currentItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }

      return [...currentItems, { ...item, quantity: 1 }];
    });
    setSuccessMessage(`${item.name} added to cart`);
  }, []);

  const increaseQuantity = useCallback((itemId: string) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decreaseQuantity = useCallback((itemId: string) => {
    setCartItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== itemId) {
          return [item];
        }

        if (item.quantity <= 1) {
          return [];
        }

        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setSpecialInstructionsState("");
  }, []);

  const setSpecialInstructions = useCallback((value: string) => {
    setSpecialInstructionsState(value);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      isCartOpen,
      specialInstructions,
      successMessage,
      addToCart,
      decreaseQuantity,
      increaseQuantity,
      removeItem,
      clearCart,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      setSpecialInstructions,
    }),
    [
      addToCart,
      cartCount,
      cartItems,
      clearCart,
      decreaseQuantity,
      increaseQuantity,
      isCartOpen,
      removeItem,
      specialInstructions,
      subtotal,
      successMessage,
      setSpecialInstructions,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}

