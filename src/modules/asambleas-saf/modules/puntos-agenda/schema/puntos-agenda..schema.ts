import * as yup from "yup";

export const puntosAgendaFilterSchema = yup.object().shape({
  year: yup.string().nonNullable(),
  fundCode: yup.string().nullable(),
});

export type PuntosAgendaFilterSchema = yup.InferType<typeof puntosAgendaFilterSchema>;