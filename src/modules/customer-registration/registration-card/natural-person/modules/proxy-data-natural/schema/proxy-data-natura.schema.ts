import { CountryCode } from '@global/constants/enums';
import { INTERNATIONAL_PHONE_MAX_LENGTH, NAME_MAX_LENGTH, NAME_MIN_LENGTH, NAMES_REGEX, PERU_PHONE_ISO_CODE, PERU_PHONE_LENGTH } from '@global/constants/validation';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import { isLegalAge } from '@global/utils/legalAge';
import * as yup from 'yup';

export const proxyDataNaturalSchema = yup.object().shape({
	documentType: yup.string().required('Este campo es requerido'),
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
	nationality: yup.string().required('Este campo es requerido'),
	birthCountry: yup.string().required('Este campo es requerido'),
	birthDate: yup
		.string()
		.test("legalAge", "Debe ser mayor de edad", (value) => isLegalAge(value))
		.required("Campo requerido"),
	maritalStatus: yup.string().required('Este campo es requerido'),
	address: yup.string().required('Este campo es requerido'),
	department: yup.string()
		.when("nationality", {
			is: CountryCode.PERU,
			then: (schema) => schema.required('Este campo es requerido'),
			otherwise: (schema) => schema.optional(),
		}),
	province: yup.string()
		.when("nationality", {
			is: CountryCode.PERU,
			then: (schema) => schema.required('Este campo es requerido'),
			otherwise: (schema) => schema.optional(),
		}),
	district: yup.string()
		.when("nationality", {
			is: CountryCode.PERU,
			then: (schema) => schema.required('Este campo es requerido'),
			otherwise: (schema) => schema.optional(),
		}),
	phone: yup.string().test("length-phone", "Número de celular inválido", (value) => {
		if (!value) return false;
		if (value.startsWith(PERU_PHONE_ISO_CODE))
			return value.length === PERU_PHONE_LENGTH;
		return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
	}).required('Este campo es requerido'),
	email: yup.string().email('Email no válido').required('Este campo es requerido'),
	profession: yup.string().required('Este campo es requerido'),

	firmType: yup.string().required('Este campo es requerido'),
	powerDate: yup.string().required('Este campo es requerido'),
	registrationNumber: yup.string().required('Este campo es requerido'),
	countryPower: yup.string().required('Este campo es requerido'),
	genre: yup.string().required('Este campo es requerido'),
});

export type ProxyDataNaturalSchema = yup.InferType<typeof proxyDataNaturalSchema>;