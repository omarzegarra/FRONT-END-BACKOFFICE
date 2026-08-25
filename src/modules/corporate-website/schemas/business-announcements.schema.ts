import * as yup from "yup";

const announcementItemSchema = yup.object({
  statusActive: yup.boolean().required(),
  title: yup
    .string()
    .trim()
    .required("El título del comunicado es obligatorio"),
  description: yup
    .string()
    .trim()
    .required("La descripción del comunicado es obligatorio"),
  publishNow: yup.boolean().required(),
  publishFromDate: yup.string().when("publishNow", {
    is: false,
    then: (schema) =>
      schema
        .trim()
        .required(
          "La fecha de inicio de publicación es obligatoria cuando se programa el comunicado",
        ),
    otherwise: (schema) => schema.trim(),
  }),
  publishFromTime: yup.string().when("publishNow", {
    is: false,
    then: (schema) =>
      schema
        .trim()
        .required(
          "La hora de inicio de publicación es obligatoria cuando se programa el comunicado",
        ),
    otherwise: (schema) => schema.trim(),
  }),
  showUntilDate: yup.string().when("publishNow", {
    is: false,
    then: (schema) =>
      schema
        .trim()
        .required(
          "La fecha de fin de publicación es obligatoria cuando se programa el comunicado",
        ),
    otherwise: (schema) => schema.trim(),
  }),
  showUntilTime: yup.string().when("publishNow", {
    is: false,
    then: (schema) =>
      schema
        .trim()
        .required(
          "La hora de fin de publicación es obligatoria cuando se programa el comunicado",
        ),
    otherwise: (schema) => schema.trim(),
  }),
  logoUrl: yup.mixed().nullable().optional(),
  comunicadoId: yup.number().optional(),
});

export const businessAnnouncementsSchema = yup.object({
  items: yup
    .array()
    .of(announcementItemSchema)
    .min(1, "Debe registrar al menos un comunicado"),
});
