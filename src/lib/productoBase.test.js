import { describe, it, expect } from "vitest";
import { productoSchema } from "./productoBase";

describe("productoSchema", () => {
  it("acepta un producto válido", () => {
    const producto = {
      name: "Leche",
      quantity: 2,
      category: "alimento",
    };

    expect(productoSchema.safeParse(producto).success).toBe(true);
  });

  it("rechaza un nombre vacío", () => {
    const producto = {
      name: "   ",
      quantity: 2,
      category: "alimento",
    };

    expect(productoSchema.safeParse(producto).success).toBe(false);
  });

  it("rechaza una cantidad inferior a 1", () => {
    const producto = {
      name: "Leche",
      quantity: 0,
      category: "alimento",
    };

    expect(productoSchema.safeParse(producto).success).toBe(false);
  });

  it("rechaza cantidades decimales", () => {
    const producto = {
      name: "Leche",
      quantity: 1.5,
      category: "alimento",
    };

    expect(productoSchema.safeParse(producto).success).toBe(false);
  });

  it("rechaza categorías no permitidas", () => {
    const producto = {
      name: "Leche",
      quantity: 2,
      category: "electronica",
    };

    expect(productoSchema.safeParse(producto).success).toBe(false);
  });
});