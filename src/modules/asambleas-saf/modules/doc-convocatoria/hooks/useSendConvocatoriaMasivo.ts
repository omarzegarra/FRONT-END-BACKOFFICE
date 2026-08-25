import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";
import { ISendConvocatoriaReq } from "../interface/convocatoria.interface";
import { enviarCorreoConvMasivo } from "../service/convocatoria.service";
import dayjs from "dayjs";

export const useSendConvocatoriaMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedSend, gestionConvFiltersBody} = useConvocatoriaContext();

    const { mutateAsync: enviarCorreoAsync } = useMutation({
        mutationFn: async (body: ISendConvocatoriaReq[]) => {
            setLoader(true);
            const fecConvFormated = dayjs(gestionConvFiltersBody.fecAvisoConv).format("DD-MM-YYYY");

            const response = await enviarCorreoConvMasivo(body, fecConvFormated);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getGestionConv"]
            });
            toast.success(data.data);
            resetSelectedSend()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        enviarCorreoAsync
    };
}