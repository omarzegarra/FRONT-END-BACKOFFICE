import * as yup from "yup";

export const registerExceptionSchema = yup.object({
  exceptionType: yup
    .string()
    .required("El tipo de excepción es requerido"),
  documents: yup.array(yup.string()).when("exceptionType", {
    is: "3",
    then: (schema) => schema.min(1, "Debe seleccionar al menos un documento").required("Seleccione al menos un documento"),
    otherwise: (schema) => schema.notRequired(),
  }),
  reason: yup.string().when("exceptionType", {
    is: "2",
    then: (schema) => schema.required("El motivo es requerido"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

export interface EmpresaFile {
  codigoEmpresa: string;
  nombreEmpresa: string;
  file: File | null;
}

export type RegisterExceptionData = yup.InferType<typeof registerExceptionSchema> & {
  exceptionFiles?: EmpresaFile[];
};