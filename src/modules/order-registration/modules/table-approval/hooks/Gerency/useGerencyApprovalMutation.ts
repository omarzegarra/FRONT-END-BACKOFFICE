import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { IBaseBodyTableApproval } from '../../interface/table-approval.interface';
import { gerencyOrderApproval } from '../../services/table-approval.service';
import { toast } from 'react-toastify';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useBoardApprovalProv } from '../../provider/BoardApprovalProvider';

export const useGerencyApprovalMutation = () => {
	const { modalBoardApproval, modalMultipleManagement } = useBoardApprovalProv();
	const setLoader = useLoaderStore((state) => state.setLoader);
	const queryClient = useQueryClient();

	const { mutateAsync: onGerencyOrderApproval } = useMutation({
		mutationFn: (body: IBaseBodyTableApproval) => {
			setLoader(true);
			return gerencyOrderApproval(body);
		},
		onSuccess: (data) => {
			toast.success(data.message);
			queryClient.invalidateQueries({ queryKey: ["get-order-approval"] });
			modalBoardApproval.closeModal();
			modalMultipleManagement.closeModal();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	return {
		onGerencyOrderApproval
	};
};
