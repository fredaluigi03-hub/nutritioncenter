import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Booking, DemoUser, Order } from "../types";
import { DEMO_USER } from "../lib/demoUser";

interface AuthState {
  user: DemoUser | null;
  bookings: Booking[];
  orders: Order[];
  loginDemo: () => void;
  logout: () => void;
  addBooking: (booking: Booking) => void;
  addOrder: (order: Order) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      bookings: [],
      orders: [],
      loginDemo: () => set({ user: DEMO_USER }),
      logout: () => set({ user: null, bookings: [], orders: [] }),
      addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
      addOrder: (order) => set((state) => ({ orders: [...state.orders, order] })),
    }),
    { name: "elite-auth" }
  )
);
