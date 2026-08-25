import * as yup from "yup";

export const repMasivoSchema = yup.object({
    funcGeneral: yup.string(),

    subjectCpType: yup.string().required("Campo requerido"),

    signatoryName: yup.string().required("Campo requerido"),

    signatoryLastName: yup.string().required("Campo requerido"),

    signatoryDocNumber: yup.string().required("Campo requerido"),

    signatoryPhoneNumber: yup.string().required("Campo requerido"),

    signatoryEmail: yup.string().required("Campo requerido").email("Email inválido"),

    signatureType: yup.string().required("Campo requerido"),
});

export type RepMasivoSchema = yup.InferType<typeof repMasivoSchema>
