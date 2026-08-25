import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";
import { IGenCartaPoderResp } from "../interface/generador-cp.interface";
import { sendSignatureCPMassive } from "../service/generador-cp.service";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useSendToSignCPMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const user = useAuthStore((state) => state.user);
    const queryClient = useQueryClient();

    const { resetSelectedCPFirma } = useGeneradorCPContext();

    const { mutateAsync: sendSignatureMasiveAsync } = useMutation({
        mutationFn: async (body: IGenCartaPoderResp[]) => {
            setLoader(true);
            const response = await sendSignatureCPMassive(body, user);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getClientesCartaPoder"]
            });
            toast.success(data.data);
            resetSelectedCPFirma()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        sendSignatureMasiveAsync
    };
}