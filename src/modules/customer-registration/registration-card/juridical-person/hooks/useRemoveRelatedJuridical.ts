import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { IRemoveFullBody } from "modules/customer-registration/interface/response-customer-registration";
import { removeRelatedJuridical } from "modules/customer-registration/services/jurical-person.service";
import { toast } from "react-toastify";

export const useRemoveRelatedJuridical = () => {

	const setLoader = useLoaderStore(state => state.setLoader);

	const { mutateAsync: onRemoveRelated } = useMutation({
		mutationKey: ["remove-related-juridical"],

		mutationFn: (body: IRemoveFullBody) => {
			setLoader(true);
			return removeRelatedJuridical(body)
		},
		onSuccess: (data) => {
			toast.success(data.message);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	return {
		onRemoveRelated
	};
};