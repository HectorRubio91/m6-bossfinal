import { obtenerProductos } from "@/lib/productos";
import ListaProductos from "./ListaProductos";

export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const productos = await obtenerProductos();

  return <ListaProductos initialData={productos} />;
}