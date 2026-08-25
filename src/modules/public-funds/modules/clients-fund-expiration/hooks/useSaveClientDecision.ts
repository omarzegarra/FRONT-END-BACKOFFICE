import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { saveClientDecision } from "../services/client-fundexp.service";
import { IRegisterOperationRequest } from "../interfaces/client-fundexp.interface";
import { toast } from "react-toastify";
import { useClientFundExpContext } from "../provider/ClientFundExpProvider";
import { queryClient } from "@global/providers";
import { useVoucherStore } from "../store/useVoucherStore";

export const useSaveClientDecision = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const resetDeposits = useVoucherStore((state) => state.resetDeposits);
    const { setSelectedClientFundExp, setCurrentClientDecision, setValidationErrors } = useClientFundExpContext()

    const { mutateAsync: saveClientDecisionAsync } = useMutation({
        mutationFn: async (body: IRegisterOperationRequest) => {
            setLoader(true);
            const response = await saveClientDecision(body);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            setSelectedClientFundExp(null)
            setCurrentClientDecision(null)
            setValidationErrors([])
            resetDeposits()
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
        saveClientDecisionAsync
    };
}
