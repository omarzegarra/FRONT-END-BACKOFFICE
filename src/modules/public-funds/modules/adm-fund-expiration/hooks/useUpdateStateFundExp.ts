import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IStateUpdateFundExpRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateStateFundExpiration } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpdateStateFundExp = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateStateFundExpirationAsync } = useMutation({
        mutationFn: async (body: IStateUpdateFundExpRequest) => {
            setLoader(true);
            const response = await updateStateFundExpiration(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getExpirationConfigByFund"]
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
        updateStateFundExpirationAsync
    };
}