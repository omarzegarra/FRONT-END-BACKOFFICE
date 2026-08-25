import { useMutation } from '@tanstack/react-query';
import { GenerateCompareSIRE } from '../interfaces/request/accounting.interface';
import { generateCompareSIRE } from '../services/accounting.service';
import { toast } from 'react-toastify';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useAuthStore } from '@global/store/auth/useAuthStore';

export const useGenerateCompareSIRE = (reset?: () => void) => {
	const setLoader = useLoaderStore((state) => state.setLoader);
	const codusu = useAuthStore((state) => state.user);

	const { mutateAsync, isPending } = useMutation({
		mutationKey: ['generateCompareSIRE'],
		mutationFn: (body: Omit<GenerateCompareSIRE, 'codusu'>) => {
			setLoader(true);
			return generateCompareSIRE({ ...body, codusu });
		},
		onSuccess: (data) => {
			if (data.status === 'SUCCESS') {
				toast.success(data.message);
				reset?.();
			} else {
				toast.error(data.message);
			}
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	return {
		mutateAsync,
		isPending,
	};
};
