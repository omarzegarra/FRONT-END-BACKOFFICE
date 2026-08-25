import * as yup from 'yup';

export const proxyPowerSchema = yup.object().shape({
	powerData: yup.string().required('Campo requerido'),
	dateInscription: yup.string().required('Campo requerido'),
	countryInscription: yup.string().required('Campo requerido'),
	numberInscription: yup.string().required('Campo requerido')
});

export type ProxyPowerSchema = yup.InferType<typeof proxyPowerSchema>;