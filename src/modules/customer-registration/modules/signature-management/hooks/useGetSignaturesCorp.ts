import { useState } from "react";
import { getSignaturesCorporate } from "../services/signature-management.service";
import { useQuery } from "@tanstack/react-query";
import { formatSignaturesCorpAdapter } from "../adapter/format-signatures.adapter";

export const useGetSignaturesCorp = (company: string, params: { [key: string]: number; }) => {
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const getSignaturesCorporateQuery = useQuery({
		queryKey: ["get-signatures-corp", { company, params }],
		queryFn: async () => {
			const raw = await getSignaturesCorporate({ company, params });
			const format = formatSignaturesCorpAdapter(raw.data.content);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			return format;
		},
		enabled: company !== "",
	});

	return {
		...getSignaturesCorporateQuery,
		totalElements,
		totalPages,
	};
};
