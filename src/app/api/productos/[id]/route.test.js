import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from "vitest";

vi.mock("@/lib/productos", () => ({
  obtenerProducto: vi.fn(),
  actualizarProducto: vi.fn(),
  eliminarProducto: vi.fn(),
}));

import {
  obtenerProducto,
  actualizarProducto,
  eliminarProducto,
} from "@/lib/productos";

import { GET, PATCH, DELETE } from "./route";

const contexto = {
  params: Promise.resolve({ id: "producto-1" }),
};

describe("/api/productos/[id]", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET devuelve un producto existente", async () => {
    const producto = {
      id: "producto-1",
      name: "Leche",
      quantity: 2,
      category: "alimento",
    };

    obtenerProducto.mockResolvedValue(producto);

    const respuesta = await GET(null, contexto);

    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual(producto);
  });

  it("GET devuelve 404 si el producto no existe", async () => {
    obtenerProducto.mockResolvedValue(undefined);

    const respuesta = await GET(null, contexto);

    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({
      error: "Producto no encontrado",
    });
  });

  it("GET devuelve 500 si ocurre un error inesperado", async () => {
    obtenerProducto.mockRejectedValue(new Error("Error de lectura"));

    const respuesta = await GET(null, contexto);

    expect(respuesta.status).toBe(500);
  });

  it("PATCH actualiza un producto existente", async () => {
    const producto = {
      id: "producto-1",
      name: "Leche entera",
      quantity: 3,
      category: "alimento",
    };

    actualizarProducto.mockResolvedValue(producto);

    const request = new Request("http://localhost/api/productos/producto-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Leche entera",
        quantity: 3,
        category: "alimento",
      }),
    });

    const respuesta = await PATCH(request, contexto);

    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual(producto);
    expect(actualizarProducto).toHaveBeenCalledWith("producto-1", {
      name: "Leche entera",
      quantity: 3,
      category: "alimento",
    });
  });

  it("PATCH devuelve 404 si el producto no existe", async () => {
    actualizarProducto.mockResolvedValue(null);

    const request = new Request("http://localhost/api/productos/producto-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Leche",
        quantity: 2,
        category: "alimento",
      }),
    });

    const respuesta = await PATCH(request, contexto);

    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({
      error: "Producto no encontrado",
    });
  });

  it("PATCH devuelve 400 si Zod rechaza los datos", async () => {
    actualizarProducto.mockRejectedValue({ name: "ZodError" });

    const request = new Request("http://localhost/api/productos/producto-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "",
        quantity: 0,
        category: "electronica",
      }),
    });

    const respuesta = await PATCH(request, contexto);

    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({
      error: "Los datos del producto no son válidos",
    });
  });

  it("PATCH devuelve 500 si ocurre un error inesperado", async () => {
    actualizarProducto.mockRejectedValue(new Error("Error de escritura"));

    const request = new Request("http://localhost/api/productos/producto-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Leche",
        quantity: 2,
        category: "alimento",
      }),
    });

    const respuesta = await PATCH(request, contexto);

    expect(respuesta.status).toBe(500);
  });

  it("DELETE elimina un producto existente", async () => {
    eliminarProducto.mockResolvedValue(true);

    const respuesta = await DELETE(null, contexto);

    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual({
      mensaje: "Producto eliminado",
    });
    expect(eliminarProducto).toHaveBeenCalledWith("producto-1");
  });

  it("DELETE devuelve 404 si el producto no existe", async () => {
    eliminarProducto.mockResolvedValue(false);

    const respuesta = await DELETE(null, contexto);

    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({
      error: "Producto no encontrado",
    });
  });

  it("DELETE devuelve 500 si ocurre un error inesperado", async () => {
    eliminarProducto.mockRejectedValue(new Error("Error de escritura"));

    const respuesta = await DELETE(null, contexto);

    expect(respuesta.status).toBe(500);
  });
});