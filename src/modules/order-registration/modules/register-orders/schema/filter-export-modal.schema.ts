import * as yup from "yup";

export const filterExportModalSchema = yup.object().shape({
  fromDate: yup.string().required("Fecha de inicio es requerida"),
  toDate: yup.string().required("Fecha de fin es requerida"),
});

export type FilterExportModalSchema = yup.InferType<typeof filterExportModalSchema>;