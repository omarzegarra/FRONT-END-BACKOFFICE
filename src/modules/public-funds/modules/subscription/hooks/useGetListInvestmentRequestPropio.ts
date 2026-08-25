import { useEffect, useState } from "react";
import { useFilterParamsSubscriptionFund } from "../store/useFilterParamsSubscriptionFund";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { formatPublicFundSubscriptionAdapter } from "../adapter/subscription-request";
import { useSearchParams } from "next/navigation";
import { getToday } from "modules/public-funds/const";
import { useSubscriptionContext } from "../provider/SubscriptionFundProvider";
import { getServiceListInvesments } from "modules/public-funds/utils";
import { Perfiles } from "modules/public-funds/interfaces/public-funds.interface";

export const useGetListInvestmentRequest = () => {
	const { placementType, perfil } = useSubscriptionContext();
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
	const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
	const setUrlParams = useFilterParamsSubscriptionFund((state) => state.setUrlParams);
	const setBodyRequest = useFilterParamsSubscriptionFund((state) => state.setBodyRequest);
	const userCode = useAuthStore((state) => state.code);
  	const searchParams = useSearchParams();

	useEffect(() => {
		if (!searchParams) return;

		const queryInvestmentDate = searchParams.get("investmentDate");
		const queryRegisterDate = searchParams.get("registerDate");
		
		const queryStatus = searchParams.get("status");
		const tesoreriaStatus = queryStatus === null 
				? "3"
				: queryStatus;
		const preStatus = queryStatus || ""; 
		const status = perfil == Perfiles.TESORERIA ? tesoreriaStatus : preStatus;

		const parsedFilters = {
			fondo: searchParams.get("investmentFund") || "",
			participe: searchParams.get("participant") || "",
			estado: status,
			fechaReg: (queryRegisterDate == null  ? (perfil !== Perfiles.TESORERIA) ? "" : getToday() : (queryRegisterDate || "")),
			fechaInv: (queryInvestmentDate == null  ? (perfil === Perfiles.TESORERIA) ? "" : getToday() : (queryInvestmentDate || "")),
			codusu: userCode ?? "",
		};
		setBodyRequest(parsedFilters);
	}, [userCode, setBodyRequest, searchParams, perfil]);

	const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['getListSubscriptions', { urlParams, bodyRequest }, userCode, placementType],
		queryFn: async () => {
			const listSubscriptionMethod = getServiceListInvesments(placementType);
			const raw = await listSubscriptionMethod(urlParams, {
				...bodyRequest,
				codusu: userCode
			});
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			return formatPublicFundSubscriptionAdapter(raw.data.content);
		},
		enabled: !!userCode && !(bodyRequest.fechaInv == null) && !!searchParams && !!placementType,
		initialData: [],
	});

	return {
		totalElements,
		totalPages,
		setUrlParams,
		urlParams,
		dataTable,
		isFetchingDataTable
	};
}