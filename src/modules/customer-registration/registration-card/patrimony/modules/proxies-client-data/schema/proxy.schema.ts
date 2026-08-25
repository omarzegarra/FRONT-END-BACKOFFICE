import { NAME_MAX_LENGTH, NAME_MIN_LENGTH, NAMES_REGEX } from '@global/constants/validation';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import * as yup from 'yup';

export const proxyPatrimonyDataSchema = yup.object().shape({
	documentType: yup.string().required('Tipo de documento es requerido'),
	documentNumber: requiredDocNumberSchema("documentType"),
	firstName: yup
		.string()
		.matches(NAMES_REGEX, "Ingrese un nombre válido")
		.min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
		.max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`)
		.required("Nombre es requerido"),
	paternalSurname: yup
		.string()
		.matches(NAMES_REGEX, "Ingrese un apellido válido")
		.required("Apellido paterno es requerido"),
	maternalSurname: yup
		.string()
		.matches(NAMES_REGEX, "Ingrese un apellido válido")
		.required("Apellido materno es requerido"),
	nationality: yup.string().required('Campo obligatorio'),
	secondNationality: yup.string().required('Campo obligatorio'),
	passport: yup.string().required('Campo obligatorio'),
	birthDate: yup.string().required('Campo obligatorio'),
	birthPlace: yup.string().required('Campo obligatorio'),
	gender: yup.string().required('Campo obligatorio'),
	residenceCountry: yup.string().required('Campo obligatorio'),
	addressDomicile: yup.string().required('Campo obligatorio'),
	phone: yup.string().required('Campo obligatorio'),
	fax: yup.string().required('Campo obligatorio'),
	email: yup.string().required('Campo obligatorio'),
	stateCivil: yup.string().required('Campo obligatorio'),
	profession: yup.string().required('Campo obligatorio'),
	isPep: yup.string().required('Campo obligatorio'),
	linkageCorilSab: yup.string().required('Campo obligatorio'),
	linkageCorilSt: yup.string().required('Campo obligatorio'),
});

export type ProxyPatrimonyDataSchema = yup.InferType<typeof proxyPatrimonyDataSchema>;

export const proxiesPatrimoniesArrayDataSchemaSchema = yup.object().shape({
	proxies: yup.array()
		.of(proxyPatrimonyDataSchema)
		.required('Los apoderados son requeridos')
		.min(1, 'Los apoderados son requeridos')
});

export type ProxiesPatrimoniesArrayDataSchemaSchema = yup.InferType<typeof proxiesPatrimoniesArrayDataSchemaSchema>;
