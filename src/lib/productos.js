import "server-only";

import { readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { productoSchema } from "./productoBase";

const rutaProductos = path.join(
  process.cwd(),
  "data",
  "productos.json"
);

async function leerProductos() {
  let contenido;

  try {
    contenido = await readFile(rutaProductos, "utf-8");
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }

  let productos;

  try {
    productos = JSON.parse(contenido);
  } catch {
    throw new Error("El archivo de productos contiene JSON inválido");
  }

  if (!Array.isArray(productos)) {
    throw new Error("El archivo de productos no contiene una lista válida");
  }

  return productos;
}

async function guardarProductos(productos) {
  await writeFile(
    rutaProductos,
    JSON.stringify(productos, null, 2),
    "utf-8"
  );
}

export async function obtenerProductos() {
  return leerProductos();
}

export async function obtenerProducto(id) {
  const productos = await leerProductos();

  return productos.find((producto) => producto.id === id);
}

export async function agregarProducto(datos) {
  const productoValidado = productoSchema.parse(datos);
  const productos = await leerProductos();

  const nuevoProducto = {
    id: randomUUID(),
    ...productoValidado,
  };

  productos.push(nuevoProducto);

  await guardarProductos(productos);

  return nuevoProducto;
}

export async function actualizarProducto(id, datos) {
  const productoValidado = productoSchema.parse(datos);
  const productos = await leerProductos();

  const indice = productos.findIndex(
    (producto) => producto.id === id
  );

  if (indice === -1) return null;

  productos[indice] = {
    id,
    ...productoValidado,
  };

  await guardarProductos(productos);

  return productos[indice];
}

export async function eliminarProducto(id) {
  const productos = await leerProductos();

  const productosActualizados = productos.filter(
    (producto) => producto.id !== id
  );

  if (productos.length === productosActualizados.length) {
    return false;
  }

  await guardarProductos(productosActualizados);

  return true;
}