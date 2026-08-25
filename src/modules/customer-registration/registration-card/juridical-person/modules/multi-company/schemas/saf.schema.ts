import * as Yup from "yup";

export const multiCompanySchemaSaf = Yup.object().shape({
  typeProduct: Yup.string().required("Debe seleccionar un tipo de producto"),

  hasVinculationWithCorilSaf: Yup.string().required("Este campo es obligatorio"),
  vinculationWithCorilSaf: Yup.string().when("hasVinculationWithCorilSaf", {
    is: (val: string | number) => val === "1",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  promoter: Yup.string().required("Este campo es obligatorio"),

  knowledgeAboutStockMarket: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  investorExperienceLevel: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  liquidityImportance: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  investmentPercentageOfNetWorth: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  riskTolerance: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  investmentHorizon: Yup.string().when("typeProduct", {
    is: (val: string | number) => val === "2" || val === "3",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
});

export type MultiCompanyFormSchemaSaf = Yup.InferType<typeof multiCompanySchemaSaf>;