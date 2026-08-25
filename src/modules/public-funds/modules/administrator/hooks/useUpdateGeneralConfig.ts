import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IGeneralConfigResp } from "../interface/setup-fund.interface";
import { updateGeneralConfig } from "../service/setupfund.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useUpdateGeneralConfig = () => {

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutate: updateGenConfig, isPending: isPendingUpdateGenConfig, isSuccess: isSuccessUpdate } = useMutation({
        mutationKey: ["updateGeneralConfig"],
        mutationFn: async (genConfigFund: IGeneralConfigResp) => {
            setLoader(true)
            let response = await updateGeneralConfig(genConfigFund);
            return response.data
        },
        onSuccess: (data: IGeneralConfigResp) => {
            queryClient.invalidateQueries({
                queryKey: ["getListGenConfigFund"],
            });
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        updateGenConfig,
        isPendingUpdateGenConfig,
        isSuccessUpdate
    }

}