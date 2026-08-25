import * as yup from 'yup';
export const archivoSchema = yup.object().shape({});
export type ArchivoSchemaType = yup.InferType<typeof archivoSchema>;