import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";
import { finalizarAsamblea } from "../service/setup-asamblea.service";
import { toast } from "react-toastify";
import { IAsambleaEstadoF } from "../interface/setup-asamblea.interface";
import { FinalAsambleaReqSchema } from "../schema/setup-asamblea.schema";

export const useFinalizarAsamblea = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { asambleaFilterBody, urlSearchPagParams, modalFinalAsambleaForm } = useSetupAsambleaContext();

    const { mutateAsync, isPending: isPendingFinalAsamblea } = useMutation({
        mutationFn: async (req: IAsambleaEstadoF) => {
            setLoader(true);
            const response = await finalizarAsamblea(req);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getFondosAsambleas", asambleaFilterBody, urlSearchPagParams],
                exact: true
            });
            toast.success(data.message);
            modalFinalAsambleaForm.closeModal()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        mutateAsync,
        isPendingFinalAsamblea
    }
}