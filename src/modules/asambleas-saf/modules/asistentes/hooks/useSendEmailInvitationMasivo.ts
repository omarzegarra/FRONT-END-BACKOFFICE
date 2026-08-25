import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAsambleaRegistrantesContext } from "../provider/AsambleaRegistrantesProvider";
import { IRegistrantEmailAsambleaFullReq } from "../interface/asistentes.interface";
import { sendEmailAsambleaMasivo } from "../service/asistentes.service";

export const useSendEmailInvitationMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedRegEnvio } = useAsambleaRegistrantesContext();

    const { mutateAsync: sendEmailAsync } = useMutation({
        mutationFn: async (request: IRegistrantEmailAsambleaFullReq) => {
            setLoader(true);
            const response = await sendEmailAsambleaMasivo(request.registrantsReq, request.convocationId);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getRegistrantesAsamblea"]
            });
            toast.success(data.data);
            resetSelectedRegEnvio()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        sendEmailAsync
    };
}