import { useMutation, useQueryClient } from '@tanstack/react-query';

import { toast } from 'react-toastify';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useBoardApprovalProv } from '../../provider/BoardApprovalProvider';
import { IBaseBodyTableApproval } from '../../interface/table-approval.interface';
import { tableOrderApproval } from '../../services/table-approval.service';

export const useTableApprovalMutation = () => {
	const { modalBoardApproval, modalMultipleManagement } = useBoardApprovalProv();
	const setLoader = useLoaderStore((state) => state.setLoader);
	const queryClient = useQueryClient();

	const { mutateAsync: onTableOrderApproval } = useMutation({
		mutationFn: (body: IBaseBodyTableApproval) => {
			setLoader(true);
			return tableOrderApproval(body);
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
		onTableOrderApproval
	};
};
