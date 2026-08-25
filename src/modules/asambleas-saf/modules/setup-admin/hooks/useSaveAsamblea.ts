import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { IAsambleaBasicInfo } from "../interface/setup-asamblea.interface";
import { saveAsamblea } from "../service/setup-asamblea.service";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";

export const useSaveAsamblea = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { asambleaFilterBody, urlSearchPagParams, modalAsambleaForm } = useSetupAsambleaContext();

    const { mutateAsync, isPending: isPendingSaveAsamblea } = useMutation({
        mutationFn: async (body: IAsambleaBasicInfo) => {
            setLoader(true);
            const response = await saveAsamblea(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getFondosAsambleas", asambleaFilterBody, urlSearchPagParams],
                exact: true
            });
            toast.success(data.message);
            modalAsambleaForm.closeModal()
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
        isPendingSaveAsamblea
    }
}