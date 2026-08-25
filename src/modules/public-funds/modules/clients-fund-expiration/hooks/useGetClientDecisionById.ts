import { useMutation } from "@tanstack/react-query"
import { getClientDecisionById } from "../services/client-fundexp.service"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useClientFundExpContext } from "../provider/ClientFundExpProvider";

export const useGetClientDecisionById = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const { setCurrentClientDecision } = useClientFundExpContext()

    const { mutateAsync: getClientDecisionByIdAsync } = useMutation({

        mutationFn: async (clientDecisionId: number) => {
            setLoader(true);
            const response = await getClientDecisionById(clientDecisionId);
            return response;
        },
        onSuccess: (data) => {
            setCurrentClientDecision(data.data)
        },
        onError: (error) => {
            //toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    })

    return {
        getClientDecisionByIdAsync
    }
}
