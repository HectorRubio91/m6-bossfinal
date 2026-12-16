import {
  describe,
  it,
  expect,
  vi,
  beforeAll,
  beforeEach,
  afterAll,
} from "vitest";
import { readFile, writeFile, unlink } from "fs/promises";
import path from "path";

vi.mock("server-only", () => ({}));

import {
  obtenerProductos,
  obtenerProducto,
  agregarProducto,
  actualizarProducto,
  eliminarProducto,
} from "./productos";

const rutaProductos = path.join(
  process.cwd(),
  "data",
  "productos.json"
);

const productosIniciales = [
  {
    id: "producto-1",
    name: "Leche",
    quantity: 2,
    category: "alimento",
  },
  {
    id: "producto-2",
    name: "Jabón",
    quantity: 1,
    category: "higiene",
  },
];

let contenidoOriginal;

describe("productos", () => {
  beforeAll(async () => {
    try {
      contenidoOriginal = await readFile(rutaProductos, "utf-8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      contenidoOriginal = null;
    }
  });

  beforeEach(async () => {
    await writeFile(
      rutaProductos,
      JSON.stringify(productosIniciales, null, 2),
      "utf-8"
    );
  });

  afterAll(async () => {
    if (contenidoOriginal === null) {
      await unlink(rutaProductos).catch(() => {});
    } else {
      await writeFile(rutaProductos, contenidoOriginal, "utf-8");
    }
  });

  it("obtiene todos los productos", async () => {
    const productos = await obtenerProductos();

    expect(productos).toEqual(productosIniciales);
  });

  it("obtiene un producto por su ID", async () => {
    const producto = await obtenerProducto("producto-1");

    expect(producto).toEqual(productosIniciales[0]);
  });

  it("devuelve undefined cuando el ID no existe", async () => {
    const producto = await obtenerProducto("inexistente");

    expect(producto).toBeUndefined();
  });

  it("añade un producto y genera un ID", async () => {
    const nuevoProducto = await agregarProducto({
      name: "Pan",
      quantity: 3,
      category: "alimento",
    });

    expect(nuevoProducto).toEqual({
      id: expect.any(String),
      name: "Pan",
      quantity: 3,
      category: "alimento",
    });

    const productos = await obtenerProductos();

    expect(productos).toHaveLength(3);
    expect(productos[2]).toEqual(nuevoProducto);
  });

  it("rechaza añadir un producto con datos inválidos", async () => {
    await expect(
      agregarProducto({
        name: "",
        quantity: 0,
        category: "electronica",
      })
    ).rejects.toMatchObject({ name: "ZodError" });

    expect(await obtenerProductos()).toHaveLength(2);
  });

  it("actualiza un producto existente", async () => {
    const producto = await actualizarProducto("producto-1", {
      name: "Leche entera",
      quantity: 4,
      category: "alimento",
    });

    expect(producto).toEqual({
      id: "producto-1",
      name: "Leche entera",
      quantity: 4,
      category: "alimento",
    });

    expect(await obtenerProductos()).toHaveLength(2);
  });

  it("devuelve null al actualizar un ID inexistente", async () => {
    const resultado = await actualizarProducto("inexistente", {
      name: "Pan",
      quantity: 1,
      category: "alimento",
    });

    expect(resultado).toBeNull();
    expect(await obtenerProductos()).toHaveLength(2);
  });

  it("rechaza actualizar con datos inválidos", async () => {
    await expect(
      actualizarProducto("producto-1", {
        name: "Leche",
        quantity: 0,
        category: "alimento",
      })
    ).rejects.toMatchObject({ name: "ZodError" });
  });

  it("elimina un producto existente", async () => {
    const resultado = await eliminarProducto("producto-1");

    expect(resultado).toBe(true);

    const productos = await obtenerProductos();

    expect(productos).toHaveLength(1);
    expect(productos[0].id).toBe("producto-2");
  });

  it("devuelve false al eliminar un ID inexistente", async () => {
    const resultado = await eliminarProducto("inexistente");

    expect(resultado).toBe(false);
    expect(await obtenerProductos()).toHaveLength(2);
  });

  it("lanza un error si el archivo contiene JSON corrupto", async () => {
    await writeFile(rutaProductos, "{ JSON incorrecto", "utf-8");

    await expect(obtenerProductos()).rejects.toThrow();
  });
});