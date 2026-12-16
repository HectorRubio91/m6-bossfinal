"use client";

import { useState } from "react";
import Link from "next/link";
import { categorias } from "@/lib/productoBase";
import {
  useProductos,
  useAgregarProducto,
} from "@/lib/productosQuery";

export default function ListaProductos({ initialData }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("alimento");

  const {
    data: productos,
    isLoading,
    error,
  } = useProductos(initialData);

  const agregarProducto = useAgregarProducto();

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await agregarProducto.mutateAsync({
        name,
        quantity: Number(quantity),
        category,
      });

      setName("");
      setQuantity(1);
      setCategory("alimento");
    } catch {
      // El error se muestra en el formulario.
    }
  }

  if (isLoading) return <p>Cargando productos...</p>;

  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-4 text-xl font-semibold">
          Añadir producto
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block">
              Nombre
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="w-full rounded border p-2"
            />
          </div>

          <div>
            <label htmlFor="quantity" className="mb-1 block">
              Cantidad
            </label>

            <input
              id="quantity"
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
              className="w-full rounded border p-2"
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-1 block">
              Categoría
            </label>

            <select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded border p-2"
            >
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={agregarProducto.isPending}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {agregarProducto.isPending
              ? "Añadiendo..."
              : "Añadir producto"}
          </button>

          {agregarProducto.isError && (
            <p className="text-red-600">
              {agregarProducto.error.message}
            </p>
          )}
        </form>
      </section>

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
                        <p className="font-semibold">
                        {producto.name}
                        </p>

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