import { CHAT_VIEW_COLUMNS } from "../const/customer-manage.const";

export const formatCustomerManageViewChatAdapter = (data: any) => {
	if (!data) return null;
	return CHAT_VIEW_COLUMNS.map((item) => ({
		label: item.label,
		value: data[item.key]
	}));
};

import { CustomerData, CustomerDataApi } from "../interface/response-customer.interface";

export const formatCampaignData = (
	data: CustomerDataApi,
): CustomerData[] => {
	if (!data || !data.session) return [];

	return data.session.map((conv) => {
		return {
			sessionId: conv.sessionId,
			clientId: conv.codeClient ? parseInt(conv.codeClient) : 0,
			isClient: conv.client ? "Yes" : "No",
			clientCode: conv.codeClient,
			fullName: conv.nameClient && conv.nameClient.trim() !== "" ? conv.nameClient : conv.nickName,
			documentNumber: conv.documentNumber,
			phoneNumber: conv.phoneNumber,
			email: conv.email,
			lastInteraction: conv.lastInteraction,
			assigned: conv.assigned,
			state: conv.state,
			chatCode: conv.chatCode,
			comments: [],
		};
	});
};
