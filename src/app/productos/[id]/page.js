import { notFound } from "next/navigation";
import { obtenerProducto } from "@/lib/productos";
import DetalleProducto from "./DetalleProducto";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  if (!producto) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: `Editar ${producto.name} | Mi lista de la compra`,
    description: `Editar los datos de ${producto.name}`,
  };
}

export default async function ProductoPage({ params }) {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  if (!producto) {
    notFound();
  }

  return <DetalleProducto producto={producto} />;
}