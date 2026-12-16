"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Error de la aplicación:", error);
  }, [error]);

  return (
    <main className="mx-auto max-w-2xl p-8 text-center">
      <h1 className="mb-4 text-3xl font-bold">
        Ha ocurrido un error
      </h1>

      <p className="mb-6 text-red-600">
        {error.message || "No se ha podido cargar esta página."}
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