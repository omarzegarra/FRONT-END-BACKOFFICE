import { EmploymentStatusCode } from "@global/constants/enums";
import * as yup from "yup";

export const employmentDataSchema = yup.object().shape({
  employmentStatus: yup.string().required("Campo requerido"),
  profession: yup.string().required("Campo requerido"),
  occupation: yup.string().required("Campo requerido"),
  economyActivity: yup.string().required("Campo requerido"),
  annualSalary: yup.string().required("Campo requerido"),
  workCenterName: yup.string().when("employmentStatus", {
    is: EmploymentStatusCode.DEPENDENT,
    then: (schema) =>
      schema.min(5, "Mínimo 5 caracteres").max(50, "Máximo 50 caracteres").required("Campo requerido"),
  }),
  jobTitle: yup.string().when("employmentStatus", {
    is: EmploymentStatusCode.DEPENDENT,
    then: (schema) => schema.max(50, "Máximo 50 caracteres").required("Campo requerido"),
  }),
  yearsOfService: yup.string().when("employmentStatus", {
    is: EmploymentStatusCode.DEPENDENT,
    then: (schema) =>
      schema.test(
        "is-number",
        "El numero debe ser mayor a 0 y menor o igual a 65",
        (value) => {
          if (!value || isNaN(+value)) return false;
          const numberValue = parseInt(value, 10);
          return numberValue > 0 && numberValue <= 65;
        }
      ),
  }),
  addressJob: yup.string().max(100, "Máximo 100 caracteres").optional(),
});

export type EmploymentDataSchema = yup.InferType<typeof employmentDataSchema>;
