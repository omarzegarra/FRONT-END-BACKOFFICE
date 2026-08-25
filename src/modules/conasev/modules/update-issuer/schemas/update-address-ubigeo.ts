import * as yup from 'yup';

export const filterAddressUbigeoSchema = yup.object().shape({
	issuerCode: yup.string().required('El código emisor es requerido')
});

export type FilterAddressUbigeoSchema = yup.InferType<typeof filterAddressUbigeoSchema>;

export const updateAddressUbigeoSchema = yup.object().shape({
	issuerCode: yup.string().required('El código emisor es requerido'),
	address: yup.string().required('La dirección es requerida'),
	ubigeo: yup.string().required('El ubigeo es requerido'),
});

export type UpdateAddressUbigeoSchema = yup.InferType<typeof updateAddressUbigeoSchema>;