import { useQuery } from "@tanstack/react-query";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { getCompanyByPermission } from "../services/custody.service";
import { formatGetCompanyPermission } from "../modules/custody/adapter/get-company-permission.adapter";
import { formatSelectCompanyAdapter, formatSelectCompanyAdapter2 } from "../modules/custody/adapter/format-select-custody.adapter";

type FormatCompanyType = "values" | "accounting";

export const useCompanyPermission = (format: FormatCompanyType = "values") => {
	const userCode = useAuthStore((state) => state.code);
	const moduleCode = useNavigationStore((state) => state.moduleSelected?.code);
	const optionCode = useNavigationStore((state) => state.optionsSelected[0]?.code);


	const {
		data,
		isFetching: isFetchingCompanyPermission,
	} = useQuery({
		queryKey: ["company-permission", { userCode, moduleCode, optionCode }],
		queryFn: async () => {
			const body = formatGetCompanyPermission(
				+userCode,
				moduleCode,
				optionCode
			);

			const response = await getCompanyByPermission(body);
			const formatted = format === "accounting"
				? formatSelectCompanyAdapter(response)
				: formatSelectCompanyAdapter2(response);

			return { formatted, raw: response };
		},
	});

	return {
		dataCompanyPermission: data?.formatted ?? [],
		rawCompanies: data?.raw ?? [],
		isFetchingCompanyPermission,
	};
};
