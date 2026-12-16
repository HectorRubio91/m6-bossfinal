"use client";

import { useEffect, useState } from "react";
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

  const [favoritos, setFavoritos] = useState([]);
  const [favoritosCargados, setFavoritosCargados] = useState(false);

  const {
    data: productos,
    isLoading,
    error,
  } = useProductos(initialData);

  const agregarProducto = useAgregarProducto();

  // Cargar los favoritos guardados en el navegador.
  useEffect(() => {
    try {
      const guardados = localStorage.getItem("productosFavoritos");

      if (guardados) {
        const datos = JSON.parse(guardados);

        if (Array.isArray(datos)) {
          setFavoritos(datos);
        }
      }
    } catch {
      setFavoritos([]);
    }

    setFavoritosCargados(true);
  }, []);

  // Guardar los favoritos cada vez que cambien.
  useEffect(() => {
    if (favoritosCargados) {
      localStorage.setItem(
        "productosFavoritos",
        JSON.stringify(favoritos)
      );
    }
  }, [favoritos, favoritosCargados]);

  function alternarFavorito(id) {
    setFavoritos((actuales) =>
      actuales.includes(id)
        ? actuales.filter((favorito) => favorito !== id)
        : [...actuales, id]
    );
  }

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

  const productosFavoritos = productos.filter((producto) =>
    favoritos.includes(producto.id)
  );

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
          Favoritos ({productosFavoritos.length})
        </h2>

        {productosFavoritos.length === 0 ? (
          <p>No tienes productos favoritos.</p>
        ) : (
          <ul className="space-y-3">
            {productosFavoritos.map((producto) => (
              <li
                key={producto.id}
                className="flex items-center justify-between rounded border p-4"
              >
                <div>
                  <p className="font-semibold">{producto.name}</p>
                  <p>Cantidad: {producto.quantity}</p>
                  <p>Categoría: {producto.category}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => alternarFavorito(producto.id)}
                    aria-label={`Quitar ${producto.name} de favoritos`}
                    title="Quitar de favoritos"
                    className="p-2 text-yellow-500 hover:text-yellow-600"
                  >
                    ★
                  </button>

                  <Link
                    href={`/productos/${producto.id}`}
                    aria-label={`Editar ${producto.name}`}
                    title="Editar producto"
                    className="rounded border p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                  >
                    🖉
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">
          Productos ({productos.length})
        </h2>

        {productos.length === 0 ? (
          <p>No hay productos todavía.</p>
        ) : (
          <ul className="space-y-3">
            {productos.map((producto) => {
              const esFavorito = favoritos.includes(producto.id);

              return (
                <li
                  key={producto.id}
                  className="flex items-center justify-between rounded border p-4"
                >
                  <div>
                    <p className="font-semibold">{producto.name}</p>
                    <p>Cantidad: {producto.quantity}</p>
                    <p>Categoría: {producto.category}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => alternarFavorito(producto.id)}
                      aria-label={
                        esFavorito
                          ? `Quitar ${producto.name} de favoritos`
                          : `Añadir ${producto.name} a favoritos`
                      }
                      title={
                        esFavorito
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                      className={`p-2 text-xl ${
                        esFavorito
                          ? "text-yellow-500"
                          : "text-gray-400 hover:text-yellow-500"
                      }`}
                    >
                      {esFavorito ? "★" : "☆"}
                    </button>

                    <Link
                      href={`/productos/${producto.id}`}
                      aria-label={`Editar ${producto.name}`}
                      title="Editar producto"
                      className="rounded border p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                    >
                      🖉
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}