import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "./authStore";
import { DEMO_USER } from "../lib/demoUser";
import type { Booking, Order } from "../types";

beforeEach(() => {
  localStorage.clear();
  useAuthStore.setState({ user: null, bookings: [], orders: [] });
});

const booking: Booking = {
  id: "b1", date: "2026-09-01", time: "10:00", firstName: "Marco", lastName: "Rossi",
  email: "marco.rossi@demo.it", phone: "+39 333 1234567", birthDate: "1990-01-01",
  goal: "Aumento massa muscolare",
};

const order: Order = { id: "o1", date: "2026-08-13T10:00:00.000Z", items: [], total: 0 };

describe("authStore", () => {
  it("starts logged out", () => {
    expect(useAuthStore.getState().user).toBeNull();
  });

  it("loginDemo logs in the demo user", () => {
    useAuthStore.getState().loginDemo();
    expect(useAuthStore.getState().user).toEqual(DEMO_USER);
  });

  it("logout clears user, bookings and orders", () => {
    useAuthStore.getState().loginDemo();
    useAuthStore.getState().addBooking(booking);
    useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.bookings).toEqual([]);
    expect(state.orders).toEqual([]);
  });

  it("addBooking appends to history", () => {
    useAuthStore.getState().addBooking(booking);
    expect(useAuthStore.getState().bookings).toEqual([booking]);
  });

  it("addOrder appends to history", () => {
    useAuthStore.getState().addOrder(order);
    expect(useAuthStore.getState().orders).toEqual([order]);
  });
});
