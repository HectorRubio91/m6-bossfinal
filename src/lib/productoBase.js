import { z } from "zod";

export const categorias = [
  "alimento",
  "limpieza",
  "higiene",
  "animales",
  "otros",
];

export const productoSchema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio"),
  quantity: z.number().int().min(1, "La cantidad debe ser como mínimo 1"),
  category: z.enum(categorias),
});