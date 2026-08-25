import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { IVinculationDataBody } from "modules/customer-registration/interface/register-vinculation-data.interface";
import { registerAuthorizedData, registerVinculationData } from "modules/customer-registration/services/natural-person.service";
import { toast } from "react-toastify";

export const useRegisterVinculation = (setCompleted: (completed: boolean) => void) => {
	const { nextStep } = useSteps();
	const setLoader = useLoaderStore(state => state.setLoader);

	const { mutateAsync: registerMutation, isPending: isPendingRegister } = useMutation({
		mutationKey: ["register-vinculation-data"],
		mutationFn: async(data: IVinculationDataBody) => {
			setLoader(true);
			return await registerVinculationData(data)
		},
		onSuccess: () => {
			setCompleted(true);
			nextStep();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const { mutateAsync: registerAuthorizedMutation, isPending: isPendingRegisterAuthorizedData } = useMutation({
		mutationKey: ["register-authorized-data"],
		mutationFn: async(data: IVinculationDataBody) => {
			setLoader(true);
			return await registerAuthorizedData(data)
		},
		onSuccess: () => {
			setCompleted(true);
			nextStep();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	return {
		registerMutation,
		isPendingRegister,
		registerAuthorizedMutation,
		isPendingRegisterAuthorizedData
	};
};
