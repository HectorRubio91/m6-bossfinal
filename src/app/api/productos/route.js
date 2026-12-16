import { NextResponse } from "next/server";
import {
  obtenerProductos,
  agregarProducto,
} from "@/lib/productos";

export async function GET() {
  try {
    const productos = await obtenerProductos();

    return NextResponse.json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);

    return NextResponse.json(
      { error: "No se pudieron obtener los productos" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let datos;

  try {
    datos = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la petición no contiene JSON válido" },
      { status: 400 }
    );
  }

  try {
    const producto = await agregarProducto(datos);

    return NextResponse.json(producto, { status: 201 });
  } catch (error) {
    const esValidacion = error.name === "ZodError";

    console.error("Error al crear producto:", error);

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