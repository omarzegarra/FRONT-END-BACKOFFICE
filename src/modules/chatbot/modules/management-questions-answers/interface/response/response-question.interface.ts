import { BaseResponse } from "@global/global.interface";

export interface QuestionData { 
  totalElements: number;
  totalPages: number; 
  currentPage: number;
  pageSize: number;
  questions: {
    id: number;
    question: string;
    answer: string;
    isFrequent: boolean;
    category: {
      id: number;
      name: string;
    };
    isClientOnly: boolean;
    createdBy: string;
    active: boolean;
    dateCreated: string;
  }[];
}

export interface QuestionDataFormat {
  totalPages: number;
  currentPage: number;
  totalRecords: number;
  results: Question[];
}

export interface Question {
  id: number;
  question: string;
  answer: string;
  isFrequent: boolean;
  category: {
    id: number;
    name: string;
  };
  isClientOnly: boolean;
  createdBy: string;
  active: boolean;
  faq:string;
  responsible:string;
  state:boolean;
  status:boolean;
  dateCreated:string;
}

export type MassiveQuestionResponse = BaseResponse<QuestionData>;