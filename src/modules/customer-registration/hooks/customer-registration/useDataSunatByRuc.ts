import { useMutation } from "@tanstack/react-query";
import { formatDataSunatByRucAdapter } from "modules/customer-registration/adapter/data-sunat-by-ruc.adapter";
import { getDataSunatByRUC } from "modules/customer-registration/services/customer-registration.service";

export const useDataSunatByRuc = () => {
	const { mutateAsync: onDataSunatByRuc, isPending: isPendingDataSunatByRuc } = useMutation({
		mutationKey: ["data-sunat-ruc"],
		mutationFn: async (ruc: string) => {
			const raw = await getDataSunatByRUC(ruc);
			return formatDataSunatByRucAdapter(raw.data);
		},
	});

	return {
		onDataSunatByRuc,
		isPendingDataSunatByRuc
	};
};
