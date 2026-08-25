import { useVirtualizedRows } from '@global/hooks/useVirtualizedRows';
import { useQuery } from '@tanstack/react-query';
import { formatCustomerLogs } from 'modules/customer-registration/adapter/customer-logs.adapter';
import { useConsultCard } from 'modules/customer-registration/provider/ConsultCardProvider';
import { getListLogs } from 'modules/customer-registration/services/customer-registration.service';
import { useLogsParamsStore } from 'modules/customer-registration/store/useLogsParamsStore';
import { useState } from 'react';

export const useCustomerLogs = () => {
	const { customer } = useConsultCard();
	const [totalPages, setTotalPages] = useState(0);
	const [totalElements, setTotalElements] = useState(0);
	const setUrlParams = useLogsParamsStore((state) => state.setUrlParams);
	const urlParams = useLogsParamsStore((state) => state.urlParams);

	const { data: customerLogs, isFetching: isFetchingCustomerLogs } = useQuery({
		queryKey: ["customer-logs", { customer, urlParams }],
		queryFn: async () => {
			const raw = await getListLogs({
				customerCode: String(customer.accountCode),
				companyCode: String(customer.company),
				params: urlParams,
			});

			setTotalPages(raw.data.totalPages);
			setTotalElements(raw.data.totalElements);
			return formatCustomerLogs(raw.data.content);
		},
		initialData: [],
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: customerLogs,
		estimateSize: 50,
		overscan: 5,
	});


	return {
		parentRef,
		virtualizer,
		dataTable: customerLogs,
		isFetchingCustomerLogs,
		totalPages,
		totalElements,
		setUrlParams,
		...urlParams
	};
};
