"use client";

import { useMutation } from "@tanstack/react-query";

async function peticion(url, opciones) {
  const respuesta = await fetch(url, opciones);

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Ha ocurrido un error");
  }

  return datos;
}

export function useAgregarProducto() {
  return useMutation({
    mutationFn: (producto) =>
      peticion("/api/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      }),
  });
}

export function useActualizarProducto() {
  return useMutation({
    mutationFn: ({ id, ...producto }) =>
      peticion(`/api/productos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      }),
  });
}

export function useEliminarProducto() {
  return useMutation({
    mutationFn: (id) =>
      peticion(`/api/productos/${id}`, {
        method: "DELETE",
      }),
  });
}