import * as yup from "yup";

export const shipmentSchedulingSchema = yup.object().shape({
	scheduleOption: yup.string()
		.required('Debe seleccionar una opción de envío')
		.oneOf(['now', 'later'], 'Opción no válida'),
	scheduledDate: yup.string().when('scheduleOption', {
		is: 'later',
		then: (schema) => schema.required('La fecha programada es requerida')
	}),
	scheduledTime: yup.string().when('scheduleOption', {
		is: 'later',
		then: (schema) => schema.required('La hora programada es requerida')
	})
});

export type ShipmentSchedulingSchema = yup.InferType<typeof shipmentSchedulingSchema>;