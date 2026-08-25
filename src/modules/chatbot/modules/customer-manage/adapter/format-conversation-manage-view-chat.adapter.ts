import { ConversationData, ConversationDataApi } from "../interface/response-conversation.interface";

export const formatConversationData = (
  data: ConversationDataApi
): ConversationData[] => {
  if (!data || !data.conversations) return [];

  return data.conversations.map((conv) => ({
    createdBy: conv.usuario,
    created: conv.fechaHora,
    comment: conv.mensaje,
  }));
};
