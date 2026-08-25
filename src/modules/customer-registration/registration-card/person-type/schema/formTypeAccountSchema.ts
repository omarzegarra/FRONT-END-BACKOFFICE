import * as yup from "yup";
import { typeAccountSchema } from "./typeAccount.schema";
import { typeCorilLinkageAccountSchema } from "./typeCorilLinkageAccount.schema";

export const formTypeAccountSchema = typeAccountSchema.concat(
  typeCorilLinkageAccountSchema
);

export type FormTypeAccountSchema = yup.InferType<typeof formTypeAccountSchema>;
