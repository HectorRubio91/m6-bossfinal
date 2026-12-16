import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from "vitest";

vi.mock("@/lib/productos", () => ({
  obtenerProductos: vi.fn(),
  agregarProducto: vi.fn(),
}));

import {
  obtenerProductos,
  agregarProducto,
} from "@/lib/productos";

import { GET, POST } from "./route";

describe("/api/productos", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET devuelve los productos con estado 200", async () => {
    const productos = [
      {
        id: "producto-1",
        name: "Leche",
        quantity: 2,
        category: "alimento",
      },
    ];

    obtenerProductos.mockResolvedValue(productos);

    const respuesta = await GET();

    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual(productos);
  });

  it("GET devuelve 500 si falla la lectura", async () => {
    obtenerProductos.mockRejectedValue(new Error("Error de lectura"));

    const respuesta = await GET();

    expect(respuesta.status).toBe(500);
    expect(await respuesta.json()).toEqual({
      error: "No se pudieron obtener los productos",
    });
  });

  it("POST crea un producto y devuelve 201", async () => {
    const producto = {
      id: "producto-1",
      name: "Leche",
      quantity: 2,
      category: "alimento",
    };

    agregarProducto.mockResolvedValue(producto);

    const request = new Request("http://localhost/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Leche",
        quantity: 2,
        category: "alimento",
      }),
    });

    const respuesta = await POST(request);

    expect(respuesta.status).toBe(201);
    expect(await respuesta.json()).toEqual(producto);
    expect(agregarProducto).toHaveBeenCalledWith({
      name: "Leche",
      quantity: 2,
      category: "alimento",
    });
  });

  it("POST devuelve 400 si Zod rechaza los datos", async () => {
    agregarProducto.mockRejectedValue({ name: "ZodError" });

    const request = new Request("http://localhost/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "",
        quantity: 0,
        category: "electronica",
      }),
    });

    const respuesta = await POST(request);

    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({
      error: "Los datos del producto no son válidos",
    });
  });

  it("POST devuelve 500 si ocurre un error inesperado", async () => {
    agregarProducto.mockRejectedValue(new Error("Error de escritura"));

    const request = new Request("http://localhost/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Leche",
        quantity: 2,
        category: "alimento",
      }),
    });

    const respuesta = await POST(request);

    expect(respuesta.status).toBe(500);
    expect(await respuesta.json()).toEqual({
      error: "No se pudo crear el producto",
    });
  });
});