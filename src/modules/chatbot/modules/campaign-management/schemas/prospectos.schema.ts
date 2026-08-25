import * as yup from 'yup';

export const prospectosSchema = yup.object().shape({
  nombre: yup.string().optional().default(''),
  telefono: yup.string().optional().default(''),
  origen: yup.string().optional().default(''),
  recibirChatbot: yup.string().optional().default(''),
  contactado: yup.string().optional().default(''),
  fechaDesde: yup.string().optional().default(''),
  fechaHasta: yup.string().optional().default(''),
});

export type ProspectosSchema = yup.InferType<typeof prospectosSchema>;
