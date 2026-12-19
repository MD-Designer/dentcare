import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Service } from "../types";

interface CartState {
  items: Service[];
  addItem: (service: Service) => void;
  removeItem: (id: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (service) =>
        set((state) => {
          const exists = state.items.some((item) => item.id === service.id);
          if (exists) return state;
          return { items: [...state.items, service] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
    }),
    { name: "dentcare-cart" },
  ),
);