"use client";

export default function Error({ error, reset }) {
  return (
    <main className="py-8 text-center">
      <h1 className="mb-4 text-2xl font-bold">
        No se pudieron cargar los productos
      </h1>

      <p className="mb-6 text-red-600">
        {error.message || "Ha ocurrido un error inesperado."}
      </p>

      <button
        onClick={() => reset()}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Intentar de nuevo
      </button>
    </main>
  );
}