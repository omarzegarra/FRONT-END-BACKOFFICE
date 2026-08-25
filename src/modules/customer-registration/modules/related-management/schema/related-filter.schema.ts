import * as yup from 'yup'

export const relatedManagementFiltersSchema = yup.object().shape({
  company: yup.string().nullable(),
  socialReason: yup.string().nullable(),
  documentNumber: yup.string().nullable(),
  typeVinculation: yup.string().nullable(),
  relationship: yup.string().nullable(),
  charge: yup.string().nullable(),
  state: yup.string().nullable(),
});

export type RelatedManagementFilters = yup.InferType<typeof relatedManagementFiltersSchema>;