import * as yup from 'yup'

export const relatedExportSchema = yup.object().shape({
  fromDate: yup.string().nullable(),
  toDate: yup.string().nullable(),
});

export type RelatedExport = yup.InferType<typeof relatedExportSchema>;