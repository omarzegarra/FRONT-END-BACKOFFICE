import httpClient from "@global/providers/HttpProvider/http.service";
import { MassiveCustomerResponse } from "../interface/response-customer.interface";
import { MassiveConversationResponse } from "../interface/response-conversation.interface";
import { CustomerManageSchema } from "../schemas/customer-manage.schema";


export const getListCampaign = async (
  page: string,
  size: string,
  filters: CustomerManageSchema
): Promise<MassiveCustomerResponse> => {
  const pageNumber = page || "0";
  const sizeNumber = size || "5";
  const params = new URLSearchParams();

  if (filters.clientName && filters.clientName.trim().length > 0) {
    params.append("nameClient", filters.clientName.trim());
  }
  if (filters.documentNumber && filters.documentNumber.trim().length > 0) {
    params.append("codeDocument", filters.documentNumber.trim());
  }
  if (filters.clientCode && filters.clientCode.trim().length > 0) {
    params.append("codeClient", filters.clientCode.trim());
  }
  if (filters.state && filters.state.trim().length > 0) {
    params.append("state", filters.state.trim());
  }

  params.append("page", pageNumber);
  params.append("size", sizeNumber);


  return httpClient(`sab-crm/api/v1/chatbot/list-sessions?${params.toString()}`, {
    method: "get",
  });
};


export const closeSession = async (
  sessionId: string,
  filters: CustomerManageSchema
): Promise<MassiveCustomerResponse> => {
  console.log("Filtros closeSession : ", filters);
  return httpClient(`sab-crm/api/v1/chatbot/sessions/${sessionId}`, {
    method: "put",
    body: { state: "CLOSED" }
  });
};


export const exportListSessions = async (
  filters: CustomerManageSchema
): Promise<Blob> => {

  const params = new URLSearchParams();

  if (filters.clientName && filters.clientName.trim().length > 0) {
    params.append("nameClient", filters.clientName.trim());
  }
  if (filters.documentNumber && filters.documentNumber.trim().length > 0) {
    params.append("codeDocument", filters.documentNumber.trim());
  }
  if (filters.clientCode && filters.clientCode.trim().length > 0) {
    params.append("codeClient", filters.clientCode.trim());
  }
  if (filters.state && filters.state.trim().length > 0) {
    params.append("state", filters.state.trim());
  }

  return httpClient(`sab-crm/api/v1/sessions/export?${params.toString()}`, {
    method: 'get',
    config: {
      responseType: "blob",
    },
  });
};


export const getListConversation = async (
  chatCode: string
): Promise<MassiveConversationResponse> => {
  console.log("listConversations chatCode : ", chatCode);
  return httpClient(`sab-crm/api/v1/conversations?sessionId=${chatCode}`, {
    method: "get"
  });
};