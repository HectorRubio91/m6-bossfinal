"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { categorias } from "@/lib/productoBase";
import {
  useActualizarProducto,
  useEliminarProducto,
} from "@/lib/productosQuery";

export default function DetalleProducto({ producto }) {
  const router = useRouter();

  const [name, setName] = useState(producto.name);
  const [quantity, setQuantity] = useState(producto.quantity);
  const [category, setCategory] = useState(producto.category);

  const actualizar = useActualizarProducto();
  const eliminar = useEliminarProducto();

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await actualizar.mutateAsync({
        id: producto.id,
        name,
        quantity: Number(quantity),
        category,
      });

      router.refresh();
    } catch {
      // El error se muestra debajo del formulario.
    }
  }

  async function handleDelete() {
    const confirmar = window.confirm(
      "¿Seguro que quieres eliminar este producto?"
    );

    if (!confirmar) return;

    try {
      await eliminar.mutateAsync(producto.id);

      router.push("/productos");
      router.refresh();
    } catch {
      // El error se muestra debajo de los botones.
    }
  }

  return (
    <div className="space-y-6">
        <Link
            href="/productos"
            className="inline-block text-sm text-gray-600 hover:text-blue-600 hover:underline"
        >
            ← Volver a los productos
        </Link>
      <h1 className="text-3xl font-bold">
        Editar producto
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block">
            Nombre
          </label>

          <input
            id="name"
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
          disabled={actualizar.isPending}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {actualizar.isPending
            ? "Guardando..."
            : "Guardar cambios"}
        </button>

        {actualizar.isError && (
          <p className="text-red-600">
            {actualizar.error.message}
          </p>
        )}
      </form>

      <div className="border-t pt-4">
        <button
          onClick={handleDelete}
          disabled={eliminar.isPending}
          className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {eliminar.isPending
            ? "Eliminando..."
            : "Eliminar producto"}
        </button>

        {eliminar.isError && (
          <p className="mt-2 text-red-600">
            {eliminar.error.message}
          </p>
        )}
      </div>
    </div>
  );
}