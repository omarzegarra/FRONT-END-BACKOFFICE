import * as yup from "yup";
import { typeCorilLinkagePersonSchema } from "./typeCorilLinkageAccount.schema";
import { typePersonSchema } from "./typePerson.schema";

export const formTypePersonSchema = typePersonSchema.concat(
  typeCorilLinkagePersonSchema
);

export type FormTypePersonSchema = yup.InferType<typeof formTypePersonSchema>;
