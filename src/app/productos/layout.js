import Link from "next/link";

export default function ProductosLayout({ children }) {
  return (
    <div className="mx-auto max-w-4xl p-8">
      <header className="mb-8 flex items-center justify-between border-b pb-4">
        <Link
          href="/productos"
          className="text-2xl font-bold hover:text-blue-600"
        >
          Mi lista de la compra
        </Link>
      </header>

      {children}
    </div>
  );
}