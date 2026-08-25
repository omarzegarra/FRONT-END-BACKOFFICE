import * as yup from "yup";
import { aditionalDataSchema } from "./aditional-data-schema";
import { beneficiaryDataSchema } from "./beneficiary-data.schema";
import { basePEPSchema } from "../../linkage-data/schema/pep-data.schema";

export const formAdditionalDataSchema = aditionalDataSchema.concat(beneficiaryDataSchema).concat(basePEPSchema)
export type FormAdditionalDataSchema = yup.InferType<typeof formAdditionalDataSchema>;