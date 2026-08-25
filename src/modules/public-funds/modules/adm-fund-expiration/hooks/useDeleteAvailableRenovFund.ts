import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { deleteAvailableRenovFund } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { IDeleteRenovFundRequest } from "../interfaces/fund-expiration.interface";

export const useDeleteAvailableRenovFund = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: deleteAvailableRnvFundAsync } = useMutation({
        mutationFn: async (request: IDeleteRenovFundRequest) => {
            setLoader(true);
            const response = await deleteAvailableRenovFund(request);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListAvailableFundsRenov"]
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
        deleteAvailableRnvFundAsync
    };
}