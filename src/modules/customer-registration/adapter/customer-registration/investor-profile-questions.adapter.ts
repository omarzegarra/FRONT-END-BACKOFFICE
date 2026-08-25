import {
  IGetInvestorProfileQuestionsFormat,
  IGetInvestorProfileQuestionsResponse,
} from "../../interface/response-customer-registration";

export const formatGetInvestorProfilesQuestions = (
  data: IGetInvestorProfileQuestionsResponse[],
): IGetInvestorProfileQuestionsFormat[] =>
  data.map((question) => ({
    questionCode: question.codigoPregunta,
    questionDescription: question.pregunta,
    answers: question.respuestas.map((answer) => ({
      value: answer.codigo,
      label: answer.descripcion,
    })),
  }));
