import { beforeEach, describe, expect, it } from "vitest";
import { services } from "../data/services";
import { useCartStore } from "./cartStore";

describe("cartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("adds a service", () => {
    useCartStore.getState().addItem(services[0]);

    expect(useCartStore.getState().items).toEqual([services[0]]);
  });

  it("does not add the same service twice", () => {
    useCartStore.getState().addItem(services[0]);
    useCartStore.getState().addItem(services[0]);

    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("removes only the selected service", () => {
    useCartStore.getState().addItem(services[0]);
    useCartStore.getState().addItem(services[1]);

    useCartStore.getState().removeItem(services[0].id);

    expect(useCartStore.getState().items).toEqual([services[1]]);
  });
});
