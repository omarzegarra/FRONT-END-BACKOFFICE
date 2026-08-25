import * as yup from 'yup';

export const seguroSchema = yup.object().shape({
	securityCompany: yup.string().required('La empresa aseguradora es requerida'),
	numberPoliza: yup.string().required('El número de poliza es requerido'),
	startDate: yup.date().nullable().required("Fecha de inicio obligatoria"),
	endDate: yup
    .date()
    .nullable()
    .required("Fecha de vencimiento obligatoria")
    .min(yup.ref("startDate"), "La fecha de vencimiento no puede ser menor a la de inicio"),
});

export type SeguroSchemaType = yup.InferType<typeof seguroSchema>;