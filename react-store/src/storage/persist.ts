import type { CartItem } from "../types";

const CART_KEY = "react-store-cart";

export const loadCart = (): CartItem[] => {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed as CartItem[];
  } catch {
    return [];
  }
};

export const saveCart = (items: CartItem[]): void => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
};

// export const loadCart = (): CartItem[] => [];
// export const saveCart = (_items: CartItem[]): void => {};
