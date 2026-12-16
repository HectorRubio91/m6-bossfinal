import { NextResponse } from "next/server";
import {
  obtenerProductos,
  agregarProducto,
} from "@/lib/productos";

export async function GET() {
  try {
    const productos = await obtenerProductos();

    return NextResponse.json(productos);
  } catch {
    return NextResponse.json(
      { error: "No se pudieron obtener los productos" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const datos = await request.json();
    const producto = await agregarProducto(datos);

    return NextResponse.json(producto, { status: 201 });
  } catch (error) {
    const esValidacion = error.name === "ZodError";

    return NextResponse.json(
      {
        error: esValidacion
          ? "Los datos del producto no son válidos"
          : "No se pudo crear el producto",
      },
      { status: esValidacion ? 400 : 500 }
    );
  }
}