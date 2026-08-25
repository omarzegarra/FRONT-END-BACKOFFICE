import dayjs from "dayjs";
import * as yup from "yup";

export const simulatorReqSchema = yup.object().shape({
    investmentFund: yup.string().required("El fondo de inversión es obligatorio."),
    investmentDate: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    }).required("La fecha de inversión es obligatoria.")
    .test(
      "is-not-weekend",
      "No se permiten fines de semana.",
      value => value && ![0, 6].includes(dayjs(value).day())
    ),
    personType: yup.string(),
    invAmount: yup.string()
        .typeError("Debe ser un número.")
        .required("El monto de inversión es obligatorio."),
    investmentType: yup.string(),
    currency: yup.string(),
    periodicity: yup.string(),
    clientCode: yup.string()
        .when("investmentType", {
            is: "2",
            then: (schema) =>
                schema.required("Si es una inversión adicional, coloque el código de cliente."),
            otherwise: (schema) => schema.nullable(),
        })
});

export type SimulatorReqSchema = yup.InferType<typeof simulatorReqSchema>;