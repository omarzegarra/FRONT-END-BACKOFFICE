import { useQuery } from "@tanstack/react-query";
import { getClientByNameRefrendo } from "../services/refrendo-masive.service";
import { formatCatalogClientAdapter } from "modules/order-registration/modules/register-orders/adapter/format-catalog-adapter";
import { useState } from "react";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useGetClientsListRefrendo = () => {
	const [search, setSearch] = useState("");
	const userCode = useAuthStore((state) => state.code);

	const { data: clientsList, isFetching: isFetchingClients } = useQuery({
		queryKey: ['get-clients-list-refrendo', { search }],
		queryFn: async () => {
			const raw = await getClientByNameRefrendo({
				codCliente: null,
				codUsu: userCode,
				nombreCliente: search
			});
			return formatCatalogClientAdapter(raw.data);
		},
		initialData: [],
		enabled: !!userCode
	});

	return {
		clientsList,
		isFetchingClients,
		setSearch
	};
};
