import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "../services/custody.service";
import { formatSelectCustomerAdapter } from "../modules/custody/adapter/format-select-custody.adapter";

export const useCustomers = (company: string, seachCustomer: string) => {
	const { data: dataCustomers = [], isFetching: isFetchingCustomers } =
		useQuery({
			queryKey: ["customer-by-company", { company, seachCustomer }],
			queryFn: async () => {
				if (company === "" || seachCustomer === "") return [];

				const body = {
					codEmpresa: +company,
					busqueda: seachCustomer,
				};

				const response = await getCustomers(body);
				return formatSelectCustomerAdapter(response.data);
			},
			enabled: !!company && !!seachCustomer,
		});

	return {
		dataCustomers,
		isFetchingCustomers,
	};
};
