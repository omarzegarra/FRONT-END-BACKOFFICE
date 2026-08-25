import { NUMBER_ONLY_REGEX } from '@global/constants/validation';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import * as yup from 'yup';

export const identificationDataSchema = yup.object().shape({
  placeIncorporation: yup.string().required('Campo obrigatório'),
  typeDocument: yup.string().required('Campo obrigatório'),
  documentNumber: requiredDocNumberSchema("typeDocument"),
  socialReason: yup.string().required('Campo obrigatório'),
  placeRegistration: yup.string().required('Campo obrigatório'),
  registrationNumber: yup
    .string()
    .matches(NUMBER_ONLY_REGEX, "Ingrese solo números")
    .required('Campo obrigatório'),
  dateIncorporation: yup.string().required('Campo obrigatório'),
  emailCoporative: yup.string()
    .required('Ingrese el correo electrónico')
    .email('Ingrese un correo electrónico válido'),
  pageWeb: yup.string().url('Ingrese una URL válida').required('Campo obrigatório'),
  department: yup.string().required('Campo obrigatório'),
  province: yup.string().required('Campo obrigatório'),
  district: yup.string().required('Campo obrigatório'),
  street: yup.string().required('Campo obrigatório'),
  address: yup.string().required('Campo obrigatório'),
  number: yup.string().required('Campo obrigatório'),
  inside: yup.string().required('Campo obrigatório'),
  countryDomicile: yup.string().required('Campo obrigatório'),
  phoneFixed: yup.string().required('Campo obrigatório'),
  phoneMobile: yup.string().required('Campo obrigatório'),
});

export type IIdentificationData = yup.InferType<typeof identificationDataSchema>;