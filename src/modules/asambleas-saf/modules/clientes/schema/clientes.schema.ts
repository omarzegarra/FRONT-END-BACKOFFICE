import * as yup from "yup";

export const clientesFilterSchema = yup.object().shape({
  officialCode: yup.string().required().nonNullable(),
  closingDate: yup.string().required().nonNullable(),
  cpEnabled: yup.string()
    .nullable()
    .transform((value) => {
      if(value === '3') return null;
      if(value === '4') return '';
      return value;
    }),
  clientCode: yup.string().nullable()
    .transform((value) => {
      if(value === '') return null;
      return value;
    })
});

export type ClientesFilterSchema = yup.InferType<typeof clientesFilterSchema>