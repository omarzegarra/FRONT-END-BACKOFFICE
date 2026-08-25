import * as yup from "yup";

const baseSchema = {
  status: yup.boolean().required(),
  name: yup.string().required("El nombre del producto es obligatorio"),
  code: yup.string().required("El código es obligatorio"),
  creationDate: yup.string().required(),
  image: yup.string().required("La imagen es obligatoria"),
  objective: yup.string().required("El objetivo es obligatorio"),
};

const safSchema = {
  ...baseSchema,
  fondoId: yup.string().required("El fondo es obligatorio"),
  tipoId: yup.string().required("El tipo es obligatorio"),
  ruc: yup.string().required("El RUC es obligatorio"),

  // Fondos de Inversión (fondoId === "1")
  plazo: yup.string().when("fondoId", {
    is: "1",
    then: (s) => s.required("El plazo de duración es obligatorio"),
    otherwise: (s) => s.nullable(),
  }),
  aPartirDe: yup.string().nullable(),
  fechaVigencia: yup.string().nullable(),
  rentabilidad: yup.string().nullable(),

  // Fondos Mutuos (fondoId === "2")
  tipoFondoMutuo: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("El tipo de fondo mutuo es obligatorio"),
    otherwise: (s) => s.nullable(),
  }),
  plazoSugeridoInversion: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("El plazo sugerido de inversión es obligatorio"),
    otherwise: (s) => s.nullable(),
  }),
  disponibilidadRescate: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La disponibilidad del rescate es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  inversionMinima: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La inversión mínima es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  tiempoMinimoPermanencia: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("El tiempo mínimo de permanencia es obligatorio"),
    otherwise: (s) => s.nullable(),
  }),
  asignacionValorCuota: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La asignación de valor cuota es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  comisionSuscripcion: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La comisión de suscripción es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  comisionUnificada: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La comisión unificada es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  comisionVigencia: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("La fecha de vigencia de comisiones es obligatoria"),
    otherwise: (s) => s.nullable(),
  }),
  comisionRescate: yup.string().when("fondoId", {
    is: "2",
    then: (s) => s.required("El rescate es obligatorio"),
    otherwise: (s) => s.nullable(),
  }),
};

const corfidSchema = {
  ...baseSchema,
  introduccion: yup.string().required("La introducción es obligatoria"),
  estructura: yup.string().required("La estructura es obligatoria"),
  finalidad: yup.string().required("La finalidad es obligatoria"),
  ventajas: yup.string().required("Las ventajas son obligatorias"),
};

export const getCreateProductSchema = (companySlug: string) => {
  let schema: object = baseSchema;
  if (companySlug === "saf") schema = safSchema;
  else if (companySlug === "corfid") schema = corfidSchema;
  return yup.object().shape(schema as any);
};
