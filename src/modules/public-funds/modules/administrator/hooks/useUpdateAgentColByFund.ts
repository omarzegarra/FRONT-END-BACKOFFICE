import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAgentColByFund } from "../service/setupfund.service";
import { IAgentColocByFundResp } from "../interface/setup-fund.interface";
import { toast } from "react-toastify";

export const useUpdateAgentColByFund = () => {

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutate: updateAgentCol, isSuccess: isSuccessUpdate } = useMutation({
        mutationKey: ["updateAgentColByFund"],
        mutationFn: async (agentColConfig: IAgentColocByFundResp) => {
            setLoader(true)
            let response = await updateAgentColByFund(agentColConfig);
            return response.data
        },
        onSuccess: (data: IAgentColocByFundResp) => {
            queryClient.invalidateQueries({
                queryKey: ["getAgentColsByFund"],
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
        updateAgentCol,
        isSuccessUpdate
    }

}