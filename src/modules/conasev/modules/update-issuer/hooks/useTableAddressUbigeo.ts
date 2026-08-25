import { useQuery } from "@tanstack/react-query";
import { useAddresUbigeoDataParams } from "../store/useAddresUbigeoDataParams";
import { getAddressList } from "../services/address-ubigeo.service";
import { useState } from "react";
import { formatListAddressUbigeo } from "../adapter/format-list-address-ubigeo.adapter";
import { useRowSelect } from "@global/providers/RowSelectProvider";

export const useTableAddressUbigeo = () => {
	const bodyRequest = useAddresUbigeoDataParams((state) => state.bodyRequest);
	const urlParams = useAddresUbigeoDataParams((state) => state.urlParams);
	const setUrlParams = useAddresUbigeoDataParams((state) => state.setUrlParams);
	const { resetSelectRow } = useRowSelect();

	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { data: dataTableAddress, isFetching: isFetchingAddress } = useQuery({
		queryKey: ["get-list-address-ubigeo", { bodyRequest, urlParams }],
		queryFn: async () => {
			const data = await getAddressList(bodyRequest, urlParams);
			const formattedData = formatListAddressUbigeo(data);
			setTotalElements(data.data.totalElements);
			setTotalPages(data.data.totalPages);
			return formattedData;
		},
	});

	return {
		dataTableAddress,
		isFetchingAddress,
		totalElements,
		totalPages,
		setUrlParams,
		resetSelectRow,
		...urlParams,
	};
};
