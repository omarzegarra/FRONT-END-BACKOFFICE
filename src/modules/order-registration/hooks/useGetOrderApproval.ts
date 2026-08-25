import { useQuery } from '@tanstack/react-query';
import { ordersToBeapprovedList } from '../services/order-registration.service';
import { formatOrderApprovalAdapter } from '../adapters/format-order-approval.adapter';
import { useState } from 'react';
import { IOrderApprovalFilter } from '../interface/approval.interface';
import { useAuthStore } from '@global/store/auth/useAuthStore';

interface Props {
	urlParams: Record<string, number>;
	bodyRequest: Omit<IOrderApprovalFilter, "params" | "usuario">;
}

export const useGetOrderApproval = ({ bodyRequest, urlParams }: Props) => {
	const [totalPage, setTotalPage] = useState(0);
	const [totalElements, setTotalElements] = useState(0);
	const user = useAuthStore((state) => state.user);

	const { data: orderApprovalList, isFetching: isFetchingOrderApproval } = useQuery({
		queryKey: ["get-order-approval", { urlParams, bodyRequest }],
		queryFn: async () => {
			const raw = await ordersToBeapprovedList({
				params: urlParams,
				...bodyRequest,
				usuario: user,
			});

			setTotalPage(raw.data.totalPages);
			setTotalElements(raw.data.totalElements);
			return formatOrderApprovalAdapter(raw.data.content);
		},
		initialData: [],
	});

	return {
		orderApprovalList,
		isFetchingOrderApproval,
		totalPage,
		totalElements,
		urlParams
	};
};
