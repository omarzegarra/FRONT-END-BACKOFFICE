import * as yup from "yup";

export const generalConfigReqSchema = yup.object().shape({
    invFundCode: yup.string().required("El código de fondo es obligatorio."),
    invFundName: yup.string(),
    teaPreOpe: yup.string().required("La TEA Pre. es obligatoria."),
    teaOpe: yup.string().required("La TEA Ope. es obligatoria."),
    periodStay: yup.string().required("El plazo es obligatorio."),
    iniPreopeDate: yup
        .string()
        .required("La Fecha Inicio Preope. es obligatoria."),
    iniOpeDate: yup
        .string()
        .required("La Fecha Inicio Operativa es obligatoria.")
        .test(
            "is-after-preope",
            "Fecha Ope. no puede ser menor a la Fecha Preope.",
            function (value) {
                const { iniPreopeDate } = this.parent;
                if (!value || !iniPreopeDate) return true;
                return new Date(value) >= new Date(iniPreopeDate);
            }
        ),
    limitSimDate: yup.string().required("La Fecha Límite Simulador es obligatoria."),
    minQuotes: yup.string().required("El nro. de Cuotas Mínimas es obligatoria.")
});

export type GeneralConfigReqSchema = yup.InferType<typeof generalConfigReqSchema>;

export const commissionConfReqSchema = yup.object().shape({
    invFundCode: yup.string().required("El código de fondo es obligatorio."),
    invFundName: yup.string(),
    factorTcBVL: yup.string().nullable(),
    valorTcBVL: yup.string().nullable(),
    factorCommSAB: yup.string().nullable(),
    valorCommSAB: yup.string().nullable(),
    factorEmiPoliza: yup.string().nullable(),
    valorEmiPoliza: yup.string().nullable(),
    factorConasev: yup.string().nullable(),
    valorConasev: yup.string().nullable(),
    factorCommBvl: yup.string().nullable(),
    valorCommBvl: yup.string().nullable(),
    factorCavali: yup.string().nullable(),
    valorCavali: yup.string().nullable(),
    factorFondoLiq: yup.string().nullable(),
    valorFondoLiq: yup.string().nullable(),
    factorFondoGarnt: yup.string().nullable(),
    valorFondoGarnt: yup.string().nullable(),
    factorIgvComm: yup.string().nullable(),
    valorIgvComm: yup.string().nullable(),
});

export type CommissionConfigReqSchema = yup.InferType<typeof commissionConfReqSchema>;

export const agentsConfReqSchema = yup.object().shape({
    agentColIds: yup.array()
});

export type AgentsConfigReqSchema = yup.InferType<typeof agentsConfReqSchema>;