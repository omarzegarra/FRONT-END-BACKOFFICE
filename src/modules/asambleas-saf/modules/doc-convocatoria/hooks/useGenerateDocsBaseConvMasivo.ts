import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";
import { IAsambleaKeyReq } from "../interface/convocatoria.interface";
import { generateDocsBaseConvMasivo } from "../service/convocatoria.service";
import { toast } from "react-toastify";

export const useGenerateDocsBaseConvMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedConvConfig } = useConvocatoriaContext();

    const { mutateAsync } = useMutation({
        mutationFn: async (body: IAsambleaKeyReq[]) => {
            setLoader(true);
            const response = await generateDocsBaseConvMasivo(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getGestionConv"]
            });
            toast.success(data.data);
            resetSelectedConvConfig()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        mutateAsync
    };
}