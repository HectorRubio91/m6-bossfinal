import { notFound } from "next/navigation";
import { obtenerProducto } from "@/lib/productos";
import DetalleProducto from "./DetalleProducto";

export const dynamic = "force-dynamic";

export default async function ProductoPage({ params }) {
  const { id } = await params;
  const producto = await obtenerProducto(id);

  if (!producto) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <DetalleProducto producto={producto} />
    </main>
  );
}