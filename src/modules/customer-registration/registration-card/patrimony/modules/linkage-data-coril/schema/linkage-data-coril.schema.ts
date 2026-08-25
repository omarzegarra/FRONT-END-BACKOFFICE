import * as yup from 'yup';

export const linkageDataCorilSchema = yup.object().shape({
	corilGroupLinkage: yup
		.string()
		.required('Este campo es requerido'),
	hasMadeInvestments: yup
		.string()
		.required('Por favor indique si ha realizado inversiones'),
	willMakeInvestments: yup
		.string()
		.required('Por favor indique si realizará inversiones'),
	seeksFinancingAlternatives: yup
		.string()
		.required('Por favor indique si busca financiamiento'),
	sabRepresentative: yup
		.string()
		.required('El representante SAB es requerido')
		.min(3, 'Mínimo 3 caracteres'),
	stRepresentative: yup
		.string()
		.required('El representante ST es requerido')
		.min(3, 'Mínimo 3 caracteres'),
	rutCode: yup
		.string()
		.optional(),
	hasWorkedWithOtherSAB: yup
		.string()
		.required('Por favor indique si ha trabajado con otra SAB'),
	currentlyWorksWithOtherSAB: yup
		.string()
		.required('Por favor indique si trabaja actualmente con otra SAB'),
	isRepresentativeOfOtherSAB: yup
		.string()
		.required('Por favor indique si es representante de otra SAB')
});

export type LinkageDataCorilSchema = yup.InferType<typeof linkageDataCorilSchema>;