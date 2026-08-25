import { useQuery } from "@tanstack/react-query";
import { getOrdersListRefrendo } from "../services/refrendo-masive.service";
import { useRefrendoMasiveParams } from "../store/useRefrendoMasiveParams";
import { formatFiltersToSearch, formatOrderRefrendoToFormat } from "../adapter/refrendo-masive.adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect, useState } from "react";
import { useRefrendoMasiveProvider } from "../provider/RefrendoMasiveProvider";

export const useGetOrdersListRefrendo = () => {
	const [totalPages, setTotalPages] = useState<number>();
	const [totalElements, setTotalElements] = useState<number>();
	const { setLoading } = useRefrendoMasiveProvider();

	const bodyRequest = useRefrendoMasiveParams((state) => state.bodyRequest);
	const setUrlParams = useRefrendoMasiveParams((state) => state.setUrlParams);
	const urlParams = useRefrendoMasiveParams((state) => state.urlParams);
	const userCode = useAuthStore((state) => state.code);

	const { data: ordersList, isFetching: isFetchingOrders } = useQuery({
		queryKey: ["getOrdersListRefrendo", { bodyRequest, urlParams }],
		queryFn: async () => {
			const formatBody = formatFiltersToSearch(bodyRequest);
			const raw = await getOrdersListRefrendo({
				...formatBody,
				codUserLog: userCode,
				params: urlParams
			});

			setTotalPages(raw.data.totalPages);
			setTotalElements(raw.data.totalElements);
			return formatOrderRefrendoToFormat(raw.data.content);
		},
		initialData: [],
	});

	useEffect(() => {
		setLoading(isFetchingOrders);
	}, [isFetchingOrders]);

	return {
		setUrlParams,
		ordersList,
		isFetchingOrders,
		totalPages,
		totalElements,
		urlParams
	};
};
