import * as yup from 'yup';

export const naturalInvestorProfileSchema = yup.object().shape({
  question1: yup.string().required('Campo requerido'),
  question2: yup.string().required('Campo requerido'),
  question3: yup.string().required('Campo requerido'),
  question4: yup.string().required('Campo requerido'),
  question5: yup.string().required('Campo requerido'),
});

export type NaturalInvestorProfileSchema = yup.InferType<typeof naturalInvestorProfileSchema>;