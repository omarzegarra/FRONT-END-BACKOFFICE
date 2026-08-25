import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IFundDecAccountUpdateRequest, IStateUpdateFundExpRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateAccountFundDecision, updateStateFundExpiration } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpdateAccountDecision = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateFundDecisionAccountAsync } = useMutation({
        mutationFn: async (body: IFundDecAccountUpdateRequest) => {
            setLoader(true);
            const response = await updateAccountFundDecision(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListDecisionFundExp"]
            });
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
        updateFundDecisionAccountAsync
    };
}