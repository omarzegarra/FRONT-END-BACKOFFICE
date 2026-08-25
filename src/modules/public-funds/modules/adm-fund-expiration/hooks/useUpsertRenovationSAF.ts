import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ISaveRenovationSAFRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { saveRenovationSAF, updateRenovationSAF } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpsertRenovationSAF = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { modalFormAvailableFund } = useFundExpirationContext()

    const { mutateAsync: upsertRenovationSAFAsync } = useMutation({
        mutationFn: async (body: ISaveRenovationSAFRequest) => {
            setLoader(true);
            const response = !!body.renovationId ? await updateRenovationSAF(body) : await saveRenovationSAF(body)             
            
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListAvailableFundsRenov"]
            });
            toast.success(data.message);
            modalFormAvailableFund.closeModal()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        upsertRenovationSAFAsync
    };
}