import Link from "next/link";

export default function ListaProductos({ productos }) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-4 text-xl font-semibold">
          Productos ({productos.length})
        </h2>

        {productos.length === 0 ? (
          <p>No hay productos todavía.</p>
        ) : (
          <ul className="space-y-3">
            {productos.map((producto) => (
              <li
                key={producto.id}
                className="flex items-center justify-between rounded border p-4"
              >
                <div>
                  <p className="font-semibold">{producto.name}</p>
                  <p>Cantidad: {producto.quantity}</p>
                  <p>Categoría: {producto.category}</p>
                </div>

                <Link
                  href={`/productos/${producto.id}`}
                  aria-label={`Editar ${producto.name}`}
                  title="Editar producto"
                  className="rounded border p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                >
                  🖉
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}