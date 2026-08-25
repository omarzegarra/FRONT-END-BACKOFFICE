import * as yup from 'yup';

export const originFundsSchema = yup.object().shape({
	originFunds: yup
		.array()
		.of(yup.string().required())
		.min(1, 'Se requiere al menos un origen de fondos')
		.required('Origen de fondos es requerido'),
	hasBankAccount: yup.string().required('Este campo es requerido'),
	entityFinancier: yup.string().required('Entidad financiera es requerida'),
	currency: yup.string().required('Moneda es requerida'),
	typeAccount: yup.string().required('Tipo de cuenta es requerido'),
	numberAccount: yup.string().required('Número de cuenta es requerido'),
	cci: yup.string().required('CCI es requerido')
});

export type OriginFundsSchema = yup.InferType<typeof originFundsSchema>;
export type Account = Omit<OriginFundsSchema, 'originFunds'>;