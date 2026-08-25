import * as yup from "yup";

export const registerPermissionSchema = yup.object().shape({
    module: yup
      .string()
      .notOneOf([" "], "Este campo no puede estar vacío")
      .required("Campo requerido"),
    menu: yup
      .string()
      .notOneOf([" "], "Este campo no puede estar vacío")
      .required("Campo requerido"),
    option: yup
      .string()
      .notOneOf([" "], "Este campo no puede estar vacío")
      .required("Campo requerido"),
    company: yup
      .array()
      .of(yup.number().required("Campo requerido"))
      .min(1, "Campo requerido")
      .required("Campo requerido"),
});

export type RegisterPermissionSchema = yup.InferType<typeof registerPermissionSchema>;
