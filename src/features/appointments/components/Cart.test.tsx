// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useCartStore } from "../store/cartStore";
import { Cart } from "./Cart";
import { services } from "../data/services";

describe("Cart", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  afterEach(cleanup);

  it("shows the empty message", () => {
    render(<Cart />);

    expect(screen.getByText("Your cart is empty")).toBeTruthy();
  });

  it("shows the added service", () => {
    useCartStore.setState({ items: [services[0]] });

    render(<Cart />);

    expect(screen.getByText(services[0].name)).toBeTruthy();
  });

  it("shows the remove cart", () => {
    useCartStore.setState({ items: [services[0]] });

    render(<Cart />);

    fireEvent.click(screen.getByRole("button", { name: /remove/i }));

    expect(screen.getByText("Your cart is empty")).toBeTruthy();
  });
});
