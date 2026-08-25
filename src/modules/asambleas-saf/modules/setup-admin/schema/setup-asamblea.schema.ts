import * as yup from "yup";

export const setupAsambleaReqSchema = yup.object().shape({
    anio: yup.number().required(),
    fondo: yup.string(),
    fechaAsamblea: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    })
});

export type SetupAsambleaReqSchema = yup.InferType<typeof setupAsambleaReqSchema>;

export const asambleaFormReqSchema = yup.object().shape({
    anio: yup.number().required(),
    fondo: yup.string().required(),
    fechaAvisoConv: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    }).required("La Fecha de Aviso es obligatoria."),
    miembroCdv1: yup.string().nullable(),
    miembroCdv2: yup.string().nullable(),
    fechaAsamblea1: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    }).required("Obligatorio.")
    .test(
            "is-after-fecaviso",
            "Debe ser posterior a Fecha Aviso.",
            function (value) {
                const { fechaAvisoConv } = this.parent;
                if (!value || !fechaAvisoConv) return true;
                return new Date(value) > new Date(fechaAvisoConv);
            }
        ),
    horaAsamblea1: yup.string().when('fechaAsamblea1', {
		is: (val) => val !== null && val !== "",
		then: (schema) => schema.required('La hora programada es requerida')
	}),
    fechaAsamblea2: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    }).nullable()
    .test(
            "is-after-fecha1",
            "Debe ser posterior a 1er Conv.",
            function (value) {
                const { fechaAsamblea1 } = this.parent;
                if (!value || !fechaAsamblea1) return true;
                return new Date(value) > new Date(fechaAsamblea1);
            }
        ),
    horaAsamblea2: yup.string().nullable(),
    estado: yup.string().nullable(),
    nroConvFinal: yup.string().nullable()
}).test(
    "fecha2-valid",
    "Debe ingresar fecha y hora de Asamblea 2, o dejar ambos vacíos.",
    function (values) {

        const fecha = values.fechaAsamblea2;
        const hora = values.horaAsamblea2;

        if (!fecha && !hora) return true;

        if (fecha && !hora) return this.createError({ path: "horaAsamblea2", message: "La hora es obligatoria" });
        if (!fecha && hora) return this.createError({ path: "fechaAsamblea2", message: "La fecha es obligatoria" });

        return true;
    }
);

export type AsambleaFormReqSchema = yup.InferType<typeof asambleaFormReqSchema>;

export const finalAsambleaReqSchema = yup.object().shape({
    nroConvFinal: yup.string().required(),
    nomFon: yup.string()
});

export type FinalAsambleaReqSchema = yup.InferType<typeof finalAsambleaReqSchema>;