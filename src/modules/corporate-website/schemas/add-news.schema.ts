import * as yup from "yup";
import { NEWS_COMPANIES } from "../modules/news/constants";

export const addNewsSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("El título de la noticia es obligatorio"),
  company: yup
    .string()
    .required("Debe seleccionar una empresa")
    .oneOf(
      [...NEWS_COMPANIES],
      "Debe seleccionar una empresa válida",
    ),
  category: yup
    .string()
    .trim()
    .required("La categoría es obligatoria"),
  isPublished: yup.boolean().required(),
  content: yup
    .string()
    .trim()
    .required("El contenido del artículo es obligatorio"),
  image: yup
    .string()
    .nullable()
    .required("La imagen es obligatoria"),
});

export type AddNewsSchemaType = yup.InferType<typeof addNewsSchema>;
