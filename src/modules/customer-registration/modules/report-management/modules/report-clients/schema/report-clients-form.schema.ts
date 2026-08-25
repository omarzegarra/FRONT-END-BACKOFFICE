import * as yup from "yup";

export const reportClientsFormSchema = yup.object({
  company: yup.string().nullable().default(""),
  status: yup.string().nullable().default(""),
  officer: yup.string().nullable().default(""),
  customerCode: yup.string().nullable().default(""),
  documentNumber: yup.string().nullable().default(""),
  clientName: yup.string().nullable().default(""),
  dateFrom: yup.date().nullable().default(null),
  dateTo: yup
    .date()
    .nullable()
    .min(yup.ref("dateFrom"), "La fecha hasta no puede ser menor que fecha desde")
    .default(null),
});

export type ReportClientsFormSchema = yup.InferType<
  typeof reportClientsFormSchema
>;