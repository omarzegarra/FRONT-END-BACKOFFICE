import * as yup from "yup";

export const quorumReqSchema = yup.object().shape({
    codFon: yup.string(),
    fCierre: yup.string().transform((value, originalValue) => {
            return originalValue === null ? "" : value
        })
});

export type QuorumReqSchema = yup.InferType<typeof quorumReqSchema>;