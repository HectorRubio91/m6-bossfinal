import { obtenerProductos } from "@/lib/productos";
import ListaProductos from "./ListaProductos";

export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const productos = await obtenerProductos();

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Mi lista de la compra
      </h1>

      <ListaProductos initialData={productos} />
    </main>
  );
}