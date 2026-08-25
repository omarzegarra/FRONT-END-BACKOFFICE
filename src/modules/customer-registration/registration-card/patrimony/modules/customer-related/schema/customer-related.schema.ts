import { DocType } from '@global/constants/enums';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import * as yup from 'yup';

export const relatedPersonSchema = yup.object().shape({
	documentType: yup.string().required('Campo requerido'),
	documentNumber: requiredDocNumberSchema("documentType"),
	typePerson: yup.string().required('Campo requerido'),
	relationClient: yup.string().required('Campo requerido'),
	reasonSocial: yup.string().when('documentType', {
		is: (schema) => schema === DocType.RUC,
		then: (schema) => schema.required('Campo requerido'),
		otherwise: (schema) => schema.notRequired()
	}),
	constitutionPlace: yup.string().required('Campo requerido'),
	countryResidence: yup.string().required('Campo requerido'),
	department: yup.string().when('countryResidence', {
		is: (schema) => schema === 'PE',
		then: (schema) => schema.required('Campo requerido'),
		otherwise: (schema) => schema.notRequired()
	}),
	province: yup.string().when('countryResidence', {
		is: (schema) => schema === 'PE',
		then: (schema) => schema.required('Campo requerido'),
		otherwise: (schema) => schema.notRequired()
	}),
	district: yup.string().when('countryResidence', {
		is: (schema) => schema === 'PE',
		then: (schema) => schema.required('Campo requerido'),
		otherwise: (schema) => schema.notRequired()
	}),
	addressDomicile: yup.string().required('Campo requerido'),
	porcentageParticipation: yup.string().required('Campo requerido'),
	linkageCorilSab: yup.string().required('Campo requerido'),
	linkageCorilSt: yup.string().required('Campo requerido')
});

export const relatedPersonsArraySchema = yup.object().shape({
	related: yup.array().of(relatedPersonSchema).required()
});

export type RelatedPersonSchema = yup.InferType<typeof relatedPersonSchema>;
export type RelatedPersonsArraySchema = yup.InferType<typeof relatedPersonsArraySchema>;