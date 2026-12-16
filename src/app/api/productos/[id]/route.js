import { NextResponse } from "next/server";
import {
  obtenerProducto,
  actualizarProducto,
  eliminarProducto,
} from "@/lib/productos";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const producto = await obtenerProducto(id);

    if (!producto) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(producto);
  } catch (error) {
    console.error("Error al obtener producto:", error);

    return NextResponse.json(
      { error: "No se pudo obtener el producto" },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    let datos;

    try {
      datos = await request.json();
    } catch {
      return NextResponse.json(
        { error: "El cuerpo de la petición no contiene JSON válido" },
        { status: 400 }
      );
    }

    const producto = await actualizarProducto(id, datos);

    if (!producto) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(producto);
  } catch (error) {
    const esValidacion = error.name === "ZodError";

    console.error("Error al actualizar producto:", error);

    return NextResponse.json(
      {
        error: esValidacion
          ? "Los datos del producto no son válidos"
          : "No se pudo actualizar el producto",
      },
      { status: esValidacion ? 400 : 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const eliminado = await eliminarProducto(id);

    if (!eliminado) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      mensaje: "Producto eliminado",
    });
  } catch (error) {
    console.error("Error al eliminar producto:", error);

    return NextResponse.json(
      { error: "No se pudo eliminar el producto" },
      { status: 500 }
    );
  }
}