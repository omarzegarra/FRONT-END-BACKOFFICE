import * as yup from 'yup';

export const consolidatedAccountSchema = yup.object({
    company: yup.string().optional(),
    dateInit: yup.string().optional(),
    dateEnd: yup.string().optional()
});
export type ConsolidatedAccountSchema = yup.InferType<typeof consolidatedAccountSchema>;