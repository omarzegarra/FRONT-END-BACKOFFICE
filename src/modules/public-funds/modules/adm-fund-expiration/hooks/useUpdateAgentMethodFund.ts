import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IUpdateAgentMethodFundExpRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateAgentsByMethodsFundExp } from "../services/fund-expiration.service";
import { toast } from "react-toastify";

export const useUpdateAgentMethodFund = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateAgentMethodFundAsync } = useMutation({
        mutationFn: async (body: IUpdateAgentMethodFundExpRequest) => {
            setLoader(true);
            const response = await updateAgentsByMethodsFundExp(body)             
            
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
        updateAgentMethodFundAsync
    };
}