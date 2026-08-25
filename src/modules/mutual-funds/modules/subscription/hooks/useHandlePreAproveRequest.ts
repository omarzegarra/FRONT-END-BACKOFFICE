import { useMutation, useQueryClient } from "@tanstack/react-query";
import { aproveSubscriptionRequest } from "../services/subscription.service";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useFilterParamsSubscriptionFund } from "../store/useFilterParamsSubscriptionFund";
import { IActionSubscriptionBody } from "../interfaces/subscription-actions.interface";
import { STATUS_ACTIONS } from "modules/mutual-funds/const";


export const useHandlePreAproveRequest = () => {
    const setLoader = useLoaderStore(state => state.setLoader);
    const { user, code: userCode } = useAuthStore();
    const queryClient = useQueryClient();
    const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
    const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
    const updateAproveRequest = useMutation({
        mutationFn: async (data: IActionSubscriptionBody) => {
            return aproveSubscriptionRequest(data);
        },
    });

    const handlePreAproveRequest = async (codRegistro: string) => {
        setLoader(true);
        const { data } = await updateAproveRequest.mutateAsync({
            codReg: codRegistro,
            estado: STATUS_ACTIONS.preAprobado,
            usuario: user
        });

        if (data == "corregir") {
            toast.error("El importe de los depositos es insuficiente");
        } else {
            toast.success("La solicitud ha sido pre-aprobada");
            queryClient.invalidateQueries({ queryKey: ['getFMListSubscriptions', { urlParams, bodyRequest }, userCode], });
        }
        setLoader(false);
    }

    return {
        handlePreAproveRequest
    };
}