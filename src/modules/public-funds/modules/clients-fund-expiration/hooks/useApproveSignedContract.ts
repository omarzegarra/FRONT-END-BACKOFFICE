import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { appproveSignedContract } from "../services/client-fundexp.service";
import { IContractStateRequest } from "../interfaces/client-fundexp.interface";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";

export const useApproveSignedContract = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: approveSignedContractAsync } = useMutation({
        mutationFn: async (request: IContractStateRequest) => {
            setLoader(true);
            const response = await appproveSignedContract(request);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["getContractsByDecision"]
            })
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        approveSignedContractAsync
    };
}
