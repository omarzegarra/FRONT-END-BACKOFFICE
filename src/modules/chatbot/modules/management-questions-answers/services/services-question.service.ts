import httpClient from "@global/providers/HttpProvider/http.service";
import { MassiveQuestionResponse } from "../interface/response/response-question.interface";
import { MassiveCategoriesResponse } from "../interface/response/response-categories.interface";
import { MassiveResponsableResponse } from "../interface/response/response-responsable.interface";
import { ManagementQuestionsAnswers, ManagementQuestionsSaveAnswers } from "../schemas/management-questions-answers.schema";
import { IRequestQuestion } from "../interface/request/request-question.interface";


export const getListQuestions = async (
  page: string,
  size: string,
  filters: ManagementQuestionsAnswers
): Promise<MassiveQuestionResponse> => {
  const pageNumber = page || "0";
  const sizeNumber = size || "5";
  const params = new URLSearchParams();

  if (filters.searchByQuestion && filters.searchByQuestion.trim().length > 0) {
    params.append("question", filters.searchByQuestion.trim());
  }

  if (filters.searchByAnswer && filters.searchByAnswer.trim().length > 0) {
    params.append("answer", filters.searchByAnswer.trim());
  }

  if (filters.searchByCategory !== undefined && filters.searchByCategory !== null) {
    params.append("categoryId", String(filters.searchByCategory));
  }

  if (filters.searchByResponsible !== undefined && filters.searchByResponsible !== null) {
    params.append("createdBy", String(filters.searchByResponsible));
  }

  if (filters.status !== undefined && filters.status !== null) {
    params.append("active", String(filters.status));
  }

  params.append("page", pageNumber);
  params.append("size", sizeNumber);

  return httpClient(`sab-crm/api/v1/questions?${params.toString()}`, {
    method: "get",
  });
};

export const getListResponsables = async (): Promise<MassiveResponsableResponse> => {
  return httpClient("sab-crm/api/v1/questions/user", {
    method: "get"
  });
};

export const getListCategories = async (): Promise<MassiveCategoriesResponse> => {
  return httpClient("sab-crm/api/v1/categories", {
    method: "get"
  });
};

export const activedQuestions = async (id: number, state: boolean): Promise<MassiveQuestionResponse> => { 
  return httpClient(`sab-crm/api/v1/questions/archived/${id}`, {
    method: "put",
    body: {isEnabled: state},
  });
};

export const updateQuestions = async (id: number, body: IRequestQuestion ): Promise<String> => { 
  return httpClient(`sab-crm/api/v1/questions/${id}`, {
    method: "put",
    body: body,
  });
};

export const updateQuestionsFrequent = async (id: number, body: IRequestQuestion ): Promise<String> => { 
  return httpClient(`sab-crm/api/v1/questions/frequent/${id}`, {
    method: "put",
    body: body,
  });
};

export const saveQuestions = async (body: IRequestQuestion ): Promise<String> => { 
  return httpClient(`sab-crm/api/v1/questions`, {
    method: "post",
    body: body,
  });
};


export const exportQuestions = async (
  filters: ManagementQuestionsAnswers
): Promise<Blob> => {
		
  const params = new URLSearchParams();

  if (filters.searchByQuestion && filters.searchByQuestion.trim().length > 0) {
    params.append("question", filters.searchByQuestion.trim());
  }

  if (filters.searchByAnswer && filters.searchByAnswer.trim().length > 0) {
    params.append("answer", filters.searchByAnswer.trim());
  }

  if (filters.searchByCategory !== undefined && filters.searchByCategory !== null) {
    params.append("categoryId", String(filters.searchByCategory));
  }

  if (filters.searchByResponsible !== undefined && filters.searchByResponsible !== null) {
    params.append("createdBy", String(filters.searchByResponsible));
  }

  if (filters.status !== undefined && filters.status !== null) {
    params.append("active", String(filters.status));
  }
  
  return httpClient(`/sab-crm/api/v1/questions/export?${params.toString()}`, {
    method: 'get',
    config: {
      responseType: "blob",
    },
  });
};