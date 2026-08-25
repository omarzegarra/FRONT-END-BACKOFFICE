import { useQuery } from "@tanstack/react-query";
import { listDocumentsRequirementAdapter } from "modules/customer-registration/adapter/list-documents-requirement.adapter";
import { getListDocumentsRequirements } from "modules/customer-registration/services/customer-registration.service";

interface IListDocumentsRequirements {
	customerType: string,
	customerCode: string;
	companyCode: string;
	requireFilesApproved?: boolean;
	typeDocument : string;
	numDocumento : string;

}

export const useGetListDocumentsRequirements = ({ customerCode, customerType, companyCode, requireFilesApproved, typeDocument,numDocumento }: IListDocumentsRequirements) => {
	const { data: listDocumentsRequirements = [], isFetching: isFetchingListDocumentsRequirements, ...rest } = useQuery({
		queryKey: ['list-documents-requirement', { customerType, customerCode, companyCode }],
		queryFn: async () => {
			const raw = await getListDocumentsRequirements(customerType, customerCode, companyCode,typeDocument,numDocumento, requireFilesApproved);
			return listDocumentsRequirementAdapter(raw.data);
		}
	});

	return {
		listDocumentsRequirements,
		isFetchingListDocumentsRequirements,
		...rest
	};
};
