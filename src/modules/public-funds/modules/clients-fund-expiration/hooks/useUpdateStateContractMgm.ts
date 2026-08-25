import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { updateDecisionStatusContract } from "../services/client-fundexp.service";

export const useUpdateStateContractMgm = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: updateStateContractMgmAsync } = useMutation({
        mutationFn: async (decisionId: number) => {
            setLoader(true);
            const response = await updateDecisionStatusContract(decisionId);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["getClientFundExpiration"]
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
        updateStateContractMgmAsync
    };
}
