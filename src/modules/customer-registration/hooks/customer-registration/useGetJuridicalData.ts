import { useQuery } from "@tanstack/react-query";
import { mapJuridicalDataResponseToSchemas } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getJuridicalCustomerData } from "modules/customer-registration/services/jurical-person.service";

export interface Props {
	clientCode: string;
	company: string;
	registrationPhase: string;
	isCompleted: boolean;
}

export const useGetJuridicalData = (props: Props) => {
	const { clientCode, company, registrationPhase, isCompleted } = props;

	const { data: juridicalData, isFetching: isFetchingJuridicalData, isSuccess: isSuccessJuridicalData } = useQuery({
		queryKey: ['juridical-customer-data', { clientCode, company, registrationPhase, isCompleted }],
		queryFn: async () => {
			const raw = await getJuridicalCustomerData({
				codCliente: clientCode,
				codEmpresa: company,
				faseRegistro: registrationPhase
			});
			return mapJuridicalDataResponseToSchemas(raw.data);
		},
		enabled: company !== "" && clientCode !== "" && Boolean(isCompleted)
	});

	return {
		juridicalData,
		isFetchingJuridicalData,
		isSuccessJuridicalData
	};
};