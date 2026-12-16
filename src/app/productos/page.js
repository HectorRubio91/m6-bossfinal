import { obtenerProductos } from "@/lib/productos";
import ListaProductos from "./ListaProductos";
import FormularioProducto from "./FormularioProducto";

export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const productos = await obtenerProductos();

  return (
    <div className="space-y-8">
      <FormularioProducto />
      <ListaProductos productos={productos} />
    </div>
  );
}