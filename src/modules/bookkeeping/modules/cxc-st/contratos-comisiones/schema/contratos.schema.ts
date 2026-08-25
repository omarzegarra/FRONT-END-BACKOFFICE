import * as yup from "yup";

export const contratosSchema = yup.object({
    nombreCliente: yup.string().optional(),
    ruc: yup.string().optional(),
    domicilio: yup.string().optional(),
    correoFacturacion: yup.string().optional(),
    numTelefono: yup.string().optional(),
    nombreRepresentante: yup.string().optional(),
    dniRepresentante: yup.string().optional(),
    poderesInscritos: yup.string().optional(),
    crv: yup.boolean().default(false),
    cirpl: yup.boolean().default(false),
    montoAdicional: yup.string().optional(),
    comision: yup.string().optional(),

    numContrato: yup.string().optional(),
    originador: yup.string().optional(),
    plazo: yup.string().optional(),
    destinatario: yup.string().optional(),
    bienFideicometido: yup.string().optional(),
    regimenOferta: yup.string().optional()
});
export type ContratosSchema = yup.InferType<typeof contratosSchema>;