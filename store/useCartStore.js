import { createStore } from "zustand/vanilla";
import { useStore as useZustandStore } from "zustand";

const savedCart = typeof window !== "undefined"
  ? JSON.parse(localStorage.getItem("cart") || "[]")
  : [];

export const cartStore = createStore((set, get) => ({
  cart: savedCart,

  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === product.id);

    let updated;

    if (existing) {
      updated = cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
    } else {
      updated = [...cart, { ...product, qty: 1 }];
    }

    set({ cart: updated });
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(updated));
    }
  },

  increaseQty: (id) => {
    const updated = get().cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );

    set({ cart: updated });
    localStorage.setItem("cart", JSON.stringify(updated));
  },

  decreaseQty: (id) => {
    const updated = get().cart
      .map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item
      );

    set({ cart: updated });
    localStorage.setItem("cart", JSON.stringify(updated));
  },

  removeFromCart: (id) => {
    const updated = get().cart.filter((item) => item.id !== id);

    set({ cart: updated });
    localStorage.setItem("cart", JSON.stringify(updated));
  },

  clearCart: () => {
    set({ cart: [] });
    localStorage.removeItem("cart");
  },
}));

export const useCartStore = (selector) => useZustandStore(cartStore, selector);
