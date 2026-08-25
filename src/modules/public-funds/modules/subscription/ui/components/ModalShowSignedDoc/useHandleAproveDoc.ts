import { useMutation, useQueryClient } from "@tanstack/react-query";
import { STATUS_ACTIONS } from "modules/public-funds/const";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { IActionSubscriptionBody } from "../../../interfaces/subscription-actions.interface";
import { aproveSubscriptionRequest } from "../../../services/subscription.service";


interface Props {
    closeParent: () => void;
}

export const useHandleAproveDoc = ({ closeParent }: Props) => {
    const setLoader = useLoaderStore(state => state.setLoader);
    const { placementType, investmentRequest } = useSubscriptionContext();
    const { user, code: userCode } = useAuthStore();
    const queryClient = useQueryClient();
    const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
    const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
    const updateAproveRequest = useMutation({
        mutationFn: async (data: IActionSubscriptionBody) => {
            return aproveSubscriptionRequest(data);
        },
    });

    const handlePreAproveRequest = async () => {
        try {
            setLoader(true);
            await updateAproveRequest.mutateAsync({
                codReg: investmentRequest.codRegistro,
                estado: STATUS_ACTIONS.aprobadoLegal,
                usuario: user
            });

            toast.success("La solicitud ha sido aprobada");
            queryClient.invalidateQueries({ queryKey: ['getListSubscriptions', { urlParams, bodyRequest }, userCode, placementType], });
            closeParent();
        } catch (error: any) {
            toast.error(error?.message || "Error al aprobar la suscripcion");
            closeParent();
        } finally {
            setLoader(false);
        }
    }

    return {
        handlePreAproveRequest
    };
}