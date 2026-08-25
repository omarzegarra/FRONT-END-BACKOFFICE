import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IGenCartaPoderResp, IGenerateCPResp } from "../interface/generador-cp.interface";
import { generateCPMasivo } from "../service/generador-cp.service";
import { toast } from "react-toastify";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";

export const useGenerateCPMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedCartasPoder } = useGeneradorCPContext();

    const { mutateAsync } = useMutation({
        mutationFn: async (body: IGenCartaPoderResp[]) => {
            setLoader(true);
            const response = await generateCPMasivo(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getClientesCartaPoder"]
            });
            toast.success(data.data);
            resetSelectedCartasPoder()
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