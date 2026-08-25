import * as yup from 'yup';

export const campaignManagementSchema = yup.object().shape({
  nombre: yup.string().optional().default(''),
  estado: yup.string().optional().default(''),
  fechaEnvio: yup.string().nullable().optional().default(''),
});

export type CampaignManagementSchema = yup.InferType<typeof campaignManagementSchema>;
