import * as yup from "yup";

export const editCavaliFormSchema = yup.object().shape({
  cavaliNumber: yup
    .string()
    .min(1, "El número de cavali debe tener al menos 1 caracter")
    .max(10, "El número de cavali no puede tener más de 10 caracteres")
    .required("El campo es requerido"),
});

export type EditCavaliFormValues = yup.InferType<typeof editCavaliFormSchema>;