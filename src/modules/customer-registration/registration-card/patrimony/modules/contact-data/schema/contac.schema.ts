import { NAME_MAX_LENGTH, NAME_MIN_LENGTH, NAMES_REGEX } from '@global/constants/validation';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import * as yup from 'yup';

export const contactDataSchema = yup.object().shape({
	documentType: yup.string().required('Seleccione un tipo de documento'),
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
	email: yup.string()
		.required('Ingrese el correo electrónico')
		.email('Ingrese un correo electrónico válido'),
	phoneFixed: yup.string().required('Ingrese el telefóno fijo es requerido'),
	charge: yup.string().required('Ingrese el cargo')
});

export type ContactDataSchema = yup.InferType<typeof contactDataSchema>;