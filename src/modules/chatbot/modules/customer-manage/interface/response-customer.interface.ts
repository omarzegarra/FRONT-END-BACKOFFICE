import { BaseResponse } from "@global/global.interface";

export interface CustomerData {
  sessionId: string;
  clientId: number;
	isClient: string;
	clientCode: string;
	fullName: string;
	documentNumber: string;
	phoneNumber: string;
	email: string;
	lastInteraction: string;
	assigned: string;
	state: string;
  chatCode: string;
	comments: { createdBy: string, created: string, comment: string }[]
}[];

export interface CustomerDataApi {
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  session: {
    sessionId: string;
    documentNumber: string;
    phoneNumber: string;
    lastInteraction: string;
    state: string;
    nickName: string;
    nameClient: string;
    codeClient: string;
    email: string;
    assigned: string;
    client: boolean;
    chatCode: string;
  }[];
}

export type MassiveCustomerResponse = BaseResponse<CustomerDataApi>;