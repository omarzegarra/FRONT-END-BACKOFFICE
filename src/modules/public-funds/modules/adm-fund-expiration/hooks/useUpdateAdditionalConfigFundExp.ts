import { useMutation } from "@tanstack/react-query";
import { IFundExpAdditionalConfigRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateAdditionalConfigProcess } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { queryClient } from "@global/providers";

export const useUpdateAdditionalConfigFundExp = (onSuccess?: () => void) => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { modalManageDecision } = useFundExpirationContext()

    const { mutateAsync: updateAdditionalConfigAsync } = useMutation({
        mutationFn: async (request: IFundExpAdditionalConfigRequest) => {
            setLoader(true);
            const response = await updateAdditionalConfigProcess(request);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            onSuccess?.();
            modalManageDecision.closeModal()
            queryClient.invalidateQueries({
                queryKey: ["getExpirationConfigByFund"]
            })
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        updateAdditionalConfigAsync
    };
};
