"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

const queryKey = ["productos"];

async function peticion(url, opciones) {
  const respuesta = await fetch(url, opciones);
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "Ha ocurrido un error");
  }

  return datos;
}

export function useProductos(initialData) {
  return useQuery({
    queryKey,
    queryFn: () => peticion("/api/productos"),
    initialData,
  });
}

export function useAgregarProducto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (producto) =>
      peticion("/api/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      }),

    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey }),
  });
}

export function useActualizarProducto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...producto }) =>
      peticion(`/api/productos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      }),

    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey }),
  });
}

export function useEliminarProducto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) =>
      peticion(`/api/productos/${id}`, {
        method: "DELETE",
      }),

    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey }),
  });
}