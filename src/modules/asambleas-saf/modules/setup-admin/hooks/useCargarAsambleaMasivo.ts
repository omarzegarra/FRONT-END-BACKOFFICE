import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IAsambleaBasicInfo } from "../interface/setup-asamblea.interface";
import { saveCargaMasivaAsamblea } from "../service/setup-asamblea.service";
import { toast } from "react-toastify";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";

export const useCargarAsambleaMasivo = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { asambleaFilterBody, urlSearchPagParams, modalAsambleaMasivo } = useSetupAsambleaContext();

    const { mutateAsync: saveAsambleaMasivo, isPending: isPendingSaveMasivo } = useMutation({
        mutationFn: async (body: IAsambleaBasicInfo[]) => {
            setLoader(true);
            const response = await saveCargaMasivaAsamblea(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                            queryKey: ["getFondosAsambleas", asambleaFilterBody, urlSearchPagParams],
                            exact: true
                        });
            toast.success(data.message);
            modalAsambleaMasivo.closeModal()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        saveAsambleaMasivo,
        isPendingSaveMasivo
    }
}