import * as yup from "yup";

export const userSchema = yup.object().shape({
  email: yup.string(),
  code: yup.string(),
  fullname: yup.string(),
  user: yup.string(),
  environment: yup.string(),
})
export type UserSchema = yup.InferType<typeof userSchema>

export const getProfileSchema = yup.object().shape({
  usuario: yup.string(),
});

export type GetProfileSchema = yup.InferType<typeof getProfileSchema>
