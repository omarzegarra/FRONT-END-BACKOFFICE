import * as yup from "yup";

export const addFirmanteSchema = yup.object({
    officialCode: yup.string().required("Campo requerido"),
    clientCode: yup.string().required("Campo requerido"),
    cpEnabled: yup.string().required("Campo requerido"),
    
    funcGeneral: yup.string(),
    
    subjectCpType: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatoryName: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatoryLastName: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatoryDocNumber: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatoryPhoneNumber: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatoryEmail: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido").email("Email inválido"),
        otherwise: (s) => s.notRequired(),
    }),

    signatureType: yup.string().when("cpEnabled", {
        is: "1",
        then: (s) => s.required("Campo requerido"),
        otherwise: (s) => s.notRequired(),
    }),
});

export type AddFirmanteSchema = yup.InferType<typeof addFirmanteSchema>
