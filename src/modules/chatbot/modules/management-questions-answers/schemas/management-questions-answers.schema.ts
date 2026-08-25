import * as Yup from "yup";

export const managementQuestionsAnswersSchema = Yup.object().shape({
  searchByQuestion: Yup.string().optional(),
  searchByAnswer: Yup.string().optional(),
  searchByCategory: Yup.string().optional(),
  searchByResponsible: Yup.string().optional(),
  status: Yup.string().optional(),
});

export type ManagementQuestionsAnswers = Yup.InferType<
  typeof managementQuestionsAnswersSchema
>;

export const managementQuestionsSaveAnswersSchema = Yup.object().shape({
  id: Yup.number().optional(),
  question: Yup.string().optional(),
  answer: Yup.string().optional(),
  isClientOnly: Yup.boolean().optional(),
  categoryId: Yup.number().optional(),
  isFrequent: Yup.boolean().optional(),
});

export type ManagementQuestionsSaveAnswers = Yup.InferType<
  typeof managementQuestionsSaveAnswersSchema
>;
