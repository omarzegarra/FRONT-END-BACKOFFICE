import * as yup from "yup";

export const digitalOrderSchema = yup.object().shape({
  hasClientRep: yup.boolean().optional(),
  principal: yup.string().required("El campo principal es requerido"),
  officer: yup.string().required("El campo officer es requerido"),
  nameOrder: yup.string().optional(),
  files: yup
    .array()
    .of(yup.mixed<File | Blob>())
    .min(1, "Debe adjuntar al menos un archivo")
    .required("Debe adjuntar al menos un archivo"),
});

export type DigitalOrderSchema = yup.InferType<typeof digitalOrderSchema>;