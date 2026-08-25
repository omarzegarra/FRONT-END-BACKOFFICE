export interface BaseResponse<T = null> {
  status: any;
  message: string;
  data: T;
}

export interface BaseResponsePaginated<T = null> {
  status: boolean;
  message: string;
  data: {
    content: T[];
    totalPages: number;
    totalElements: number;
  };
}

