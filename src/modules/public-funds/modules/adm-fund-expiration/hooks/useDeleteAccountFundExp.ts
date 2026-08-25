import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { deleteAccountFundExp } from "../services/fund-expiration.service";
import { toast } from "react-toastify";

export const useDeleteAccountFundExp = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: deleteAccountFundExpAsync } = useMutation({
        mutationFn: async (configId: number) => {
            setLoader(true);
            const response = await deleteAccountFundExp(configId);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListAccountsFundExp"]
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
        deleteAccountFundExpAsync
    };
}