import { getDocumentNumberSchema, requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as Yup from "yup";

export const relatedManagementSchema = Yup.object().shape({
  company: Yup.string().required("Empresa es requerida"),
  typeVinculation: Yup.string().required("Tipo de vinculación es requerido"),
  typeDocument: Yup.string().required("Tipo de documento es requerido"),
  documentNumber: getDocumentNumberSchema("typeDocument"),
  socialReason: Yup.string().required("Nombre/Razón social es requerido"),
  country: Yup.string().required("País es requerido"),
  relation: Yup.string().nullable().optional(),
  charge: Yup.string().nullable().optional(),
  whatCompanyIsLinked: Yup.array()
    .of(Yup.string())
    .min(1, "Debe seleccionar al menos una empresa vinculada")
    .required("Empresa vinculada es requerida"),
  percentageParticipation: Yup.number()
    .transform((value, originalValue) => {
      if (originalValue === '') return 0;
      return Number(originalValue);
    })
    .max(100, 'El porcentaje no puede ser mayor a 100')
    .optional(),
  startDate: Yup.string().required("Fecha de inicio es requerida"),
  endDate: Yup.string().nullable(),
  state: Yup.string().required("Estado es requerido"),
  isFinanced: Yup.boolean(),
  linkageSubtype: Yup.string().max(100, 'No puede ingresar mas de 100 caracteres'),
  workingCompany: Yup.string().required("Empresa donde labora es requerida"),
  personType: Yup.string().required("Tipo de persona es requerido"),
  financingCurrency: Yup.string().when('isFinanced', {
    is: true,
    then: (schema) => schema.required('La moneda es requerida'),
    otherwise: (schema) => schema.notRequired()
  }),
  financingAmount: Yup.number()
    .transform((value, originalValue) => originalValue === "" ? undefined : value)
    .when('isFinanced', {
      is: true,
      then: (schema) => schema.positive().required('El importe ese requerido'),
      otherwise: (schema) => schema.notRequired()
    }),
  familyLinkage: Yup.boolean().default(false),
  familyLinkageRefs: Yup.array()
    .of(
      Yup.object({
        documentType: Yup.string().required("El tipo de documento es requerido"),
        documentNumber: Yup.string()
          .required("El número de documento es requerido")
          .when("documentType", {
            is: "1", // DNI
            then: (schema) => schema.matches(/^\d{8}$/, "El D.N.I. debe tener exactamente 8 dígitos"),
          })
          .when("documentType", {
            is: "6", // RUC
            then: (schema) => schema.matches(/^\d{11}$/, "El R.U.C. debe tener exactamente 11 dígitos"),
          }),
        name: Yup.string().nullable().optional(),
      })
    )
    .when('familyLinkage', {
      is: true,
      then: (schema) => schema.min(1, "Debe agregar al menos una persona"),
      otherwise: (schema) => schema.notRequired()
    }),
  linkageCriteria: Yup.string().nullable().optional(),
});

export type RelatedManagementData = Yup.InferType<typeof relatedManagementSchema>