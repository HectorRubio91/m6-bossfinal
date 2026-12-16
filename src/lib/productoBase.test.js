import { describe, it, expect } from "vitest";
import { productoSchema } from "./productoBase";

describe("productoSchema", () => {
  it("acepta un producto válido", () => {
    const producto = {
      name: "Leche",
      quantity: 2,
      category: "alimento",
    };

    const resultado = productoSchema.safeParse(producto);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(producto);
  });

  it("elimina los espacios sobrantes del nombre", () => {
    const producto = {
      name: "  Jamón  ",
      quantity: 1,
      category: "alimento",
    };

    const resultado = productoSchema.safeParse(producto);

    expect(resultado.success).toBe(true);
    expect(resultado.data.name).toBe("Jamón");
  });

  it("rechaza un nombre formado solo por espacios", () => {
    const resultado = productoSchema.safeParse({
      name: "   ",
      quantity: 2,
      category: "alimento",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["name"]);
    expect(resultado.error.issues[0].message).toBe(
      "El nombre es obligatorio"
    );
  });

  it("rechaza una cantidad igual a cero", () => {
    const resultado = productoSchema.safeParse({
      name: "Leche",
      quantity: 0,
      category: "alimento",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["quantity"]);
    expect(resultado.error.issues[0].message).toBe(
      "La cantidad debe ser como mínimo 1"
    );
  });

  it("rechaza cantidades decimales", () => {
    const resultado = productoSchema.safeParse({
      name: "Leche",
      quantity: 1.5,
      category: "alimento",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["quantity"]);
  });

  it("rechaza cantidades que no sean números", () => {
    const resultado = productoSchema.safeParse({
      name: "Leche",
      quantity: "2",
      category: "alimento",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["quantity"]);
  });

  it("rechaza categorías no permitidas", () => {
    const resultado = productoSchema.safeParse({
      name: "Leche",
      quantity: 2,
      category: "electronica",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["category"]);
  });

  it("rechaza productos sin nombre", () => {
    const resultado = productoSchema.safeParse({
      quantity: 2,
      category: "alimento",
    });

    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0].path).toEqual(["name"]);
  });

  it.each([
    "alimento",
    "limpieza",
    "higiene",
    "animales",
    "otros",
  ])("acepta la categoría %s", (category) => {
    const resultado = productoSchema.safeParse({
      name: "Producto",
      quantity: 1,
      category,
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data.category).toBe(category);
  });
});