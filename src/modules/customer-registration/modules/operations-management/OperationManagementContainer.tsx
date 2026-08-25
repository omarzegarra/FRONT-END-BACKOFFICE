'use client';

import { FilterConsultCard } from "modules/customer-registration/components/FilterConsultCard/FilterConsultCard";
import { TableConsultCartd } from "modules/customer-registration/components/TableConsultCartd/TableConsultCartd";
import { ConsultCardProvider } from "modules/customer-registration/provider/ConsultCardProvider";


export const OperationManagementContainer = () => {
	return (
		<ConsultCardProvider>
			<FilterConsultCard />
			<TableConsultCartd module='operations-management' />
		</ConsultCardProvider>
	);
};
