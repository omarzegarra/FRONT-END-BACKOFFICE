import * as yup from 'yup';

export const quotationSchema = yup.object().shape({
	provider: yup
		.string()
		.required('Proveedor es requerido'),
	buy: yup
		.number()
		.required('Tasa de compra es requerida')
		.moreThan(0, 'Debe ser mayor que cero')
		.typeError('Debe ser un número válido'),
	sell: yup
		.number()
		.required('Tasa de venta es requerida')
		.moreThan(0, 'Debe ser mayor que cero')
		.typeError('Debe ser un número válido'),
	adjustmentSell: yup
		.number()
		.required('Ajuste de venta es requerido')
		.moreThan(0, 'Debe ser mayor que cero')
		.typeError('Debe ser un número válido'),
	adjustmentBuy: yup
		.number()
		.required('Ajuste de compra es requerido')
		.moreThan(0, 'Debe ser mayor que cero')
		.typeError('Debe ser un número válido'),
});

export type QuotationSchema = yup.InferType<typeof quotationSchema>;