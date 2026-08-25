import * as yup from "yup";

export const templateCreateSchema = yup.object({
  nombre: yup
    .string()
    .required("El nombre es requerido")
    .matches(/^[a-z0-9_]+$/, "Solo minúsculas, números y guiones bajos")
    .max(100),
  categoria: yup
    .string()
    .oneOf(["MARKETING", "UTILITY", "AUTHENTICATION"], "Categoría inválida")
    .required("La categoría es requerida"),
  idioma: yup.string().default("es"),
  headerFormat: yup.string().oneOf(['NONE', 'TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT']).default('NONE'),
  encabezado: yup.string().max(60).optional(),
  headerMediaUrl: yup.string().transform((v) => v || undefined).optional(),
  headerPublicUrl: yup.string().transform((v) => v || undefined).optional(),
  cuerpo: yup.string().required("El cuerpo del mensaje es requerido").max(1024),
  piePagina: yup.string().max(60).optional(),
  ejemplosCuerpo: yup.array().of(yup.string().defined()).optional(),
});

export type TemplateCreateSchema = yup.InferType<typeof templateCreateSchema>;
