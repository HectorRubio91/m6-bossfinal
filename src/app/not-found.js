import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl p-8 text-center">
      <h1 className="mb-4 text-3xl font-bold">
        Producto no encontrado
      </h1>

      <p className="mb-6">
        El producto que buscas no existe o ha sido eliminado.
      </p>

      <Link
        href="/productos"
        className="text-blue-600 hover:underline"
      >
        Volver a los productos
      </Link>
    </main>
  );
}