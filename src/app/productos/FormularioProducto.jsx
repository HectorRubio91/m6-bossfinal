"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { categorias } from "@/lib/productoBase";
import { useAgregarProducto } from "@/lib/productosQuery";

export default function FormularioProducto() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("alimento");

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

      router.refresh();
    } catch {
      // El error se muestra en el formulario.
    }
  }

  return (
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
  );
}