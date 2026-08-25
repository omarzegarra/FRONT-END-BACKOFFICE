import * as Yup from "yup";

export const multiCompanySchemaSab = Yup.object().shape({
  hasVinculationWithCorilSab: Yup.string().required(
    "Este campo es obligatorio",
  ),
  vinculationWithCorilSab: Yup.string().when("hasVinculationWithCorilSab", {
    is: (val: string | number) => val === "1",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  riskProfile: Yup.string().required("Este campo es obligatorio"),
  operations: Yup.array()
    .of(Yup.string())
    .min(1, "Debe seleccionar al menos una operación")
    .required("Debe seleccionar al menos una operación"),
  officer: Yup.string().required("Este campo es obligatorio"),
});

export type MultiCompanyFormSchemaSab = Yup.InferType<
  typeof multiCompanySchemaSab
>;
