import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ICommissionResp } from "../interface/setup-fund.interface";
import { Icon } from "next/dist/lib/metadata/types/metadata-types";
import { toast } from "react-toastify";
import { updateCommissionConfig } from "../service/setupfund.service";

export const useUpdateCommissionConfig = () => {

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutate: updateCommConfig, isPending: isPendingUpdateCommConfig, isSuccess: isSuccessUpdate } = useMutation({
        mutationKey: ["updateCommissionConfig"],
        mutationFn: async (commConfigFund: ICommissionResp) => {
            setLoader(true)
            let response = await updateCommissionConfig(commConfigFund);
            return response.data
        },
        onSuccess: (data: ICommissionResp) => {
            queryClient.invalidateQueries({
                queryKey: ["getListCommissionsFund"],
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
        updateCommConfig,
        isPendingUpdateCommConfig,
        isSuccessUpdate
    }

}