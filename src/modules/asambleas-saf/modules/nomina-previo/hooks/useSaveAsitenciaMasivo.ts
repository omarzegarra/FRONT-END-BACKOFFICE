import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAsistenciaPreviewContext } from "../provider/AsistenciaPreviewProvider";
import { IAsistenciaRegistranteSaveReq } from "../interface/asistencia-prev.interface";
import { saveAsistenciaMasivo } from "../service/asistencia-preview.service";

export const useSaveAsistenciaMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedAsistentePreview } = useAsistenciaPreviewContext();

    const { mutateAsync } = useMutation({
        mutationFn: async (body: IAsistenciaRegistranteSaveReq[]) => {
            setLoader(true);
            const response = await saveAsistenciaMasivo(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getAsistenciaPreview"]
            });
            toast.success(data.message);
            resetSelectedAsistentePreview()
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