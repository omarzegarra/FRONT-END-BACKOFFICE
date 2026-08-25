import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";
import { IAsambleaBasicInfo } from "../interface/setup-asamblea.interface";
import { updateAsamblea } from "../service/setup-asamblea.service";
import { toast } from "react-toastify";

export const useUpdateAsamblea = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { asambleaFilterBody, urlSearchPagParams, modalAsambleaForm } = useSetupAsambleaContext();

    const { mutateAsync: updateAsambleaAsync, isPending: isPendingUpdateAsamblea } = useMutation({
        mutationFn: async (body: IAsambleaBasicInfo) => {
            setLoader(true);
            const response = await updateAsamblea(body);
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
        updateAsambleaAsync,
        isPendingUpdateAsamblea
    }
}