import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ISaveFundExpirationRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { saveFundExpirationConfig, updateFundExpirationConfig } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpsertFundExpConfig = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { modalFormFundExp, setFundExpInfo } = useFundExpirationContext()

    const { mutateAsync: upsertFundExpirationAsync } = useMutation({
        mutationFn: async (body: ISaveFundExpirationRequest) => {
            setLoader(true);
            const response = await updateFundExpirationConfig(body);

            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getExpirationConfigByFund"]
            });
            queryClient.invalidateQueries({
                queryKey: ["getFundProcessById"]
            });
            toast.success(data.message);
            modalFormFundExp.closeModal()   
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        upsertFundExpirationAsync
    };
}