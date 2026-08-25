import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IFundExpMainConfigDto } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { preConfigFundExpiration } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpsertFundExpPreConfig = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { modalFormFundExpMain } = useFundExpirationContext();

    const { mutateAsync: preConfigFundExpirationAsync } = useMutation({
        mutationFn: async (body: IFundExpMainConfigDto) => {
            setLoader(true);
            return await preConfigFundExpiration(body);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListFundExpirationConfig"]
            });
            toast.success(data.message);
            modalFormFundExpMain.closeModal();
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        preConfigFundExpirationAsync
    };
}
