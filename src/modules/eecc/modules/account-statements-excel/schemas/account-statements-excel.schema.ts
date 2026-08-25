import * as yup from "yup";

export const accountStatementsExcelSchema = yup.object().shape({
    dateYear: yup.string().required("La fecha es obligatoria"),
    dateMonth: yup.string().required("El mes es obligatorio"),
    clientCode: yup.string().required("El codigo del cliente es obligatorio"),
});

export type AccountStatementsExcelSchema = yup.InferType<typeof accountStatementsExcelSchema>;