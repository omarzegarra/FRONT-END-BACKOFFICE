import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";
import { IDocConvPublicarReq } from "../interface/convocatoria.interface";
import { publicarDocsExtranetMasivo } from "../service/convocatoria.service";

export const usePublicarEstinvMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedPublicar} = useConvocatoriaContext();

    const { mutateAsync: publicarEstinvAsync } = useMutation({
        mutationFn: async (body: IDocConvPublicarReq[]) => {
            setLoader(true);
            const response = await publicarDocsExtranetMasivo(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getGestionConv"]
            });
            toast.success(data.data);
            resetSelectedPublicar()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        publicarEstinvAsync
    };
}