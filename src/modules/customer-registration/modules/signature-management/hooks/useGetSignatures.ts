import { useState } from "react";
import { getSignatures } from "../services/signature-management.service";
import { useQuery } from "@tanstack/react-query";
import { formatSignaturesAdapter } from "../adapter/format-signatures.adapter";

export const useGetSignatures = (company: string, params: { [key: string]: number; }) => {
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const getSignaturesQuery = useQuery({
		queryKey: ["get-signatures", { company, params }],
		queryFn: async () => {
			const raw = await getSignatures({ company, params });
			const format = formatSignaturesAdapter(raw.data);
			setTotalElements(format.totalElements);
			setTotalPages(format.totalPages);
			return format.content;
		},
		enabled: company !== "",
	});

	return {
		...getSignaturesQuery,
		totalElements,
		totalPages,
	};
};
