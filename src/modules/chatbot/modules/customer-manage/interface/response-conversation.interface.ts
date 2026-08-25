import { BaseResponse } from "@global/global.interface";

export interface ConversationData {
  createdBy: string;
  created: string;
  comment: string;
}

export interface ConversationDataApi {
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  conversations: {
    idConversacion: string;
    idMensaje: string;
    fechaHora: string;
    usuario: string;
    idSession: string;
    mensaje: string;
    contexto: string;
  }[];
}

export type MassiveConversationResponse = BaseResponse<ConversationDataApi>;