import { useQuery } from "@tanstack/react-query";

import { useState } from "react";
import { IBodyCustodyRequest } from "../interfaces/request/custody-letter.interface";
import { getCustody } from "../services/custody.service";
import { formatGetCustodyAdapter } from "../modules/custody/adapter/get-custody.adapter";

interface IBodyCustodyRequestWrapper {
	page: number;
	size: number;
	bodyRequest: IBodyCustodyRequest;
}

export const useGetCustodyQuery = ({ bodyRequest, page, size }: IBodyCustodyRequestWrapper) => {
	const [totalPages, setTotalPages] = useState(0);
	const [totalElement, setTotalElement] = useState(0);

	const {
		data: dataTableCustody = [],
		isFetching: isFetchingCustody,
		...custodyRest
	} = useQuery({
		queryKey: ["get-custody", { page, size, bodyRequest }],
		queryFn: async () => {
			if (!bodyRequest.codEmpresa || !bodyRequest.fechaInicio) return [];
			const response = await getCustody(bodyRequest, page, size);
			setTotalPages(response.data.totalPages);
			setTotalElement(response.data.totalElements);
			const data = formatGetCustodyAdapter(response.data.content);
			return data;
		},
	});

	return {
		dataTableCustody,
		isFetchingCustody,
		totalElement,
		totalPages,
		...custodyRest
	};
};
