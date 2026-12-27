import { create } from "zustand";
import type { User } from "../types";
import { persist } from "zustand/middleware";

interface AuthState {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,

      login: (email) =>
        set({
          user: {
            id: crypto.randomUUID(),
            name: email.split("@")[0],
            email,
          },
        }),
      logout: () => {
        set({
          user: null,
        });
      },
    }),
    { name: "dentcare-auth" },
  ),
);
