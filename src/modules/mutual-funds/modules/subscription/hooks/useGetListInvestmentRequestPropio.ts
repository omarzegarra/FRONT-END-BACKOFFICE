import { useEffect, useState } from "react";
import { useFilterParamsSubscriptionFund } from "../store/useFilterParamsSubscriptionFund";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useFMSubscriptionContext } from "../provider/FMSubscriptionFundProvider";
import { formatPublicFundSubscriptionAdapter } from "../adapter/susbscription.adapter";
import { getServiceListInvesments } from "modules/mutual-funds/utils";
import { CANAL_VALUES, getToday } from "modules/mutual-funds/const";
import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";

export const useGetListInvestmentRequest = () => {
	const { perfil } = useFMSubscriptionContext();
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

		const queryRegisterDate = searchParams.get("registerDate");
		
		const queryStatus = searchParams.get("status");
		const tesoreriaStatus = queryStatus === null 
				? "3"
				: queryStatus;
		const preStatus = queryStatus || ""; 
		const status = perfil == Perfiles.TESORERIA ? tesoreriaStatus : preStatus;

		const queryCanal = searchParams.get("canal");
		const canal = (queryCanal && queryCanal !== CANAL_VALUES.TODOS) ? queryCanal : "";

		const parsedFilters = {
			fondo: searchParams.get("investmentFund") || "",
			participe: searchParams.get("participant") || "",
			estado: status,
			fechaReg: (queryRegisterDate == null  ? (perfil !== Perfiles.TESORERIA) ? "" : getToday() : (queryRegisterDate || "")),
			codusu: userCode ?? "",
			canal,
		};
		setBodyRequest(parsedFilters);
	}, [userCode, setBodyRequest, searchParams, perfil]);

	const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['getFMListSubscriptions', { urlParams, bodyRequest }, userCode],
		queryFn: async () => {
			const listSubscriptionMethod = getServiceListInvesments();
			const raw = await listSubscriptionMethod(urlParams, {
				...bodyRequest,
				codusu: "454"
			});
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			return formatPublicFundSubscriptionAdapter(raw.data.content);
		},
		enabled: !!userCode && !!searchParams,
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