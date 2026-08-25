import { useMutation, useQueryClient } from '@tanstack/react-query';
import { IParamsUploadValueRequest } from '../modules/custody/interfaces/request/body-value-letter.interface';
import { uploadValue } from '../modules/custody/services/value.service';
import { toast } from 'react-toastify';
import { useQueryParamsCustodyStore } from '../store/useQueryParamsCustodyStore';

export const useUploadFileValue = (onResetUploadFile?: () => void, isRefresh?: boolean) => {
	const queryClient = useQueryClient();

	const urlParams = useQueryParamsCustodyStore((state) => state.urlParams);
	const bodyRequest = useQueryParamsCustodyStore((state) => state.bodyRequest);

	const { mutateAsync: uploadFileValueMutation, isPending: isPendingUploadFile } = useMutation({
		mutationKey: ['upload-file-value',{
			page: urlParams.page,
			size: urlParams.size,
			bodyRequest
		}],
		mutationFn: ({ params, body }: { params: IParamsUploadValueRequest, body: FormData; }) => uploadValue(params, body),
		onSuccess: () => {
			onResetUploadFile();

			if (isRefresh) {
				queryClient.invalidateQueries({
					queryKey: ['get-custody'],
				});
			}
		},
		onError: (error) => {
			toast.error(error.message);
		}
	});

	return {
		uploadFileValueMutation,
		isPendingUploadFile
	};
};
