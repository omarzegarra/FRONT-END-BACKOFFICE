import * as yup from "yup";

export const addPuntoAgendaFormSchema = yup.object().shape({
  year: yup.string().nonNullable().required(),
  description: yup.string().nonNullable().required(),
  quorumType: yup.string().nonNullable().required(),
  fundCodes: yup.array().of(yup.string()),
  closeConfig: yup.boolean(),
  derechoSep: yup.boolean()
});

export type AddPuntoAgendaFormSchema = yup.InferType<typeof addPuntoAgendaFormSchema>;