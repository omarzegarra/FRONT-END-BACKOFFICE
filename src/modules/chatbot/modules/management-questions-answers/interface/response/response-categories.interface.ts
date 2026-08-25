import { BaseResponse } from "@global/global.interface";

export interface CategoriesApi_original {
  success: boolean;
  data: {
    categories: CategoryApi[];
    totalElements: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
  errors: any;
  code: any;
  message: any;
  traceId: string;
}


export interface CategoriesApi {
    categories: CategoryApi[];
    totalElements: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
}

export interface CategoryApi {
  id: number;
  name: string;
  createdBy: string | null;
  createdAt: string | null;
  updatedBy: string | null;
  updatedAt: string | null;
  questionCount: number;
}

// si necesitas formatear en tu app a un modelo más usable:
export interface CategoryFormat {
  id: number;
  name: string;
  createdBy?: string | null;
  questionCount: number;

  // extras que usabas en questions
  faq?: string;
  responsible?: string;
  state?: boolean;
  status?: boolean;
}

export type MassiveCategoriesResponse = BaseResponse<CategoriesApi>;