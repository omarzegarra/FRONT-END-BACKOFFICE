import { useQuery } from "@tanstack/react-query";
import { getCompaniesListAssetManagementByUser } from "../services/asset-management.service";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";

const COMPANIES_MOCK: { label: string; value: string }[] = [
	{ label: "Empresa Demo 1", value: "100" },
	{ label: "Empresa Demo 2", value: "22" },
	{ label: "Empresa Demo 3", value: "3" },
];

export const useGetCompaniesListPatrimony = () => {
	const userCode = useAuthStore((state) => state.code);

	const { data: companiesList, isFetching: isFetchingCompanies, isError } = useQuery({
		queryKey: ["companies-list-asset-management", userCode],
		queryFn: async () => {
			const raw = await getCompaniesListAssetManagementByUser(+userCode);
			const format = createSelectAdapter("companyName", "companyCode");
			return format(raw.data);
		},
		enabled: !!userCode,
		initialData: [],
	});

	return {
		companiesList: isError ? COMPANIES_MOCK : companiesList,
		isFetchingCompanies,
		isMock: isError,
	};
};
