import { useModal } from "@global/hooks/useModal";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, useCallback } from "react";
import { useConsultCustomerStore } from "../../store/useConsultCustomerStore";
import { getListCampaign, closeSession, getListConversation } from "../../services/services-campaign.service";
import { formatCampaignData } from "../../adapter/format-customer-manage-view-chat.adapter";
import { formatConversationData } from "../../adapter/format-conversation-manage-view-chat.adapter";
import { CustomerData } from "../../interface/response-customer.interface";
import { toast } from "react-toastify";

export const useCustomerManageTable = () => {
	const [currentCustomer, setCurrentCustomer] = useState(null);
	const modalViewChatMethods = useModal();

	const onViewChat = async (data: CustomerData) => {
		modalViewChatMethods.openModal();
		const response = await getListConversation(data.sessionId);
		const formatted = formatConversationData(response.data);
		data.comments = formatted;
		setCurrentCustomer(data);
	};

	const onCloseModal = () => {
		modalViewChatMethods.closeModal();
		setCurrentCustomer(null);
	};

	const bodyRequest = useConsultCustomerStore((state) => state.bodyRequest);
	const urlParams = useConsultCustomerStore((state) => state.urlParams);
	const setUrlParams = useConsultCustomerStore((state) => state.setUrlParams);
	const resetBodyRequest = useConsultCustomerStore((state) => state.reset);
	const setLoader = useLoaderStore((state) => state.setLoader);
	const advancedFilters = useModal();
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
	const { page, size } = urlParams;
	const [currentItem, setCurrentItem] = useState<CustomerData>(null);

	const handleSetUrlParams = useCallback(
		(newParams: Partial<typeof urlParams>) => setUrlParams(newParams),
		[setUrlParams]
	);

	const { data = [], isFetching } = useQuery({
		queryKey: ["list-sessions", { page, size, bodyRequest }],
		queryFn: async () => {
			setLoader(true);
			const response = await getListCampaign(
				page.toString(),
				size.toString(),
				bodyRequest
			);
			setLoader(false);
			const data = formatCampaignData(
				response.data,
			);
			setTotalElements(response.data.totalElements);
			setTotalPages(response.data.totalPages);
			return data;
		},
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: data,
		estimateSize: 50,
		overscan: 5,
	});


	const queryClient = useQueryClient();

	const { mutate: handleCloseConversation
	} = useMutation({
		mutationKey: ["close-session", { bodyRequest }],
		mutationFn: async (id: string) => {
			setLoader(true);
			console.log("Render hook close-session:", { id, bodyRequest });
			return await closeSession(id, bodyRequest);
		},
		onSuccess: (response) => {
			toast.success(response.message || "Sesión cerrada correctamente");
			queryClient.invalidateQueries({
				queryKey: ["list-sessions2"],
			});
		},
		onError: (error: any) => {
			toast.error(error?.message || "Error al cerrar la sesión");
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	return {
		parentRef,
		virtualizer,
		dataTable: data,
		modalViewChatMethods: {
			...modalViewChatMethods,
			openModal: onViewChat,
			closeModal: onCloseModal,
		},
		currentCustomer,
		handleCloseConversation,
		...urlParams,
		setUrlParams: handleSetUrlParams,
		totalElements,
		totalPages,
		isFetching,
	};
};
