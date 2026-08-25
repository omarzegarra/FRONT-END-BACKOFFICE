import * as yup from "yup";

export const userManageSchema = yup.object().shape({
  dniNumber: yup
    .string()
    .min(8, "DNI debe tener 8 caracteres")
    .max(8, "DNI debe tener 8 caracteres")
    .required("Campo requerido"),
  paternalSurname: yup
    .string()
    .min(2, "Apellido debe tener al menos 2 caracteres")
    .required("Campo requerido"),
  maternalSurname: yup
    .string()
    .min(2, "Apellido debe tener al menos 2 caracteres")
    .required("Campo requerido"),
  name: yup
    .string()
    .min(3, "Nombre debe tener al menos 3 caracteres")
    .required("Campo requerido"),
  phone: yup
    .string()
    .min(9, "Teléfono debe tener al menos 9 caracteres")
    .max(9, "Teléfono debe tener 9 caracteres")
    .required("Campo requerido"),
  email: yup
    .string()
    .email("Ingrese un correo válido")
    .required("Campo requerido"),
  userName: yup
    .string()
    .min(3, "Mínimo 3 caracteres")
    .required("Campo requerido"),
  company: yup.string().nullable().optional(),
});

export type UserManageSchema = yup.InferType<typeof userManageSchema>;
