import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IUpdateStatusMethodFundExpRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateStatusMethodsFundExp } from "../services/fund-expiration.service";
import { toast } from "react-toastify";

export const useUpdateStatusMethodFund = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateStatusMethodFundAsync } = useMutation({
        mutationFn: async (body: IUpdateStatusMethodFundExpRequest) => {
            setLoader(true);
            const response = await updateStatusMethodsFundExp(body)             
            
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListMethodsFundExp"]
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
        updateStatusMethodFundAsync
    };
}