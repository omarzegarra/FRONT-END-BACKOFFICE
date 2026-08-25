import { useQuery } from "@tanstack/react-query";
import { formatSelectCustomerAdapter } from "modules/values/modules/custody/adapter/format-select-custody.adapter";
import { getCodCliente } from "../services/transferencias.service";

export const useCodCliente = (company: string, seachCustomer: string) => {
	const { data: dataCustomers = [], isFetching: isFetchingCustomers } =
		useQuery({
			queryKey: ["customer-by-company2", { company, seachCustomer }],
			queryFn: async () => {
				if (company === "") return [];

				const body = {
					codEmpresa: +company,
					busqueda: seachCustomer,
				};

				const response = await getCodCliente(body);
				return formatSelectCustomerAdapter(response.data);
			},
			enabled: !!company,
		});

	return {
		dataCustomers,
		isFetchingCustomers,
	};
};
