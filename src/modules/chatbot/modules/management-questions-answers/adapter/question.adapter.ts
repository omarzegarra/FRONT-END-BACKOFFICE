import { QuestionDataFormat, QuestionData, Question } from "../interface/response/response-question.interface";
import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";

export const formatQuestions = (data: QuestionData): QuestionDataFormat => {
  return {
    totalPages: data.totalPages,
    currentPage: data.currentPage,
    totalRecords: data.totalElements,
    results: data.questions.map((result): Question => ({
      id: result.id,
      question: result.question,
      answer: result.answer,
      isFrequent: result.isFrequent,
      category: result.category,
      isClientOnly: result.isClientOnly,
      createdBy: result.createdBy,
      active: result.active,
      faq: "",
      responsible: "",
      state: false,
      status: false,
      dateCreated: result.dateCreated,
    })),
  };
};