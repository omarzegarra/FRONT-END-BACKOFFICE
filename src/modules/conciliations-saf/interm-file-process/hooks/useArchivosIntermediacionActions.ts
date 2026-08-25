import { queryClient } from "@global/providers";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { conciliacionAsignarCodigos } from "../services/interm-file-process.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";


export const useArchivosIntermediacionActions = () => {
    const { user } = useAuthStore();
    const setLoader = useLoaderStore((state) => state.setLoader);

    const reload = () => {
        queryClient.invalidateQueries({
            queryKey: ["getListLoadedFiles"],
        });
        queryClient.invalidateQueries({
            queryKey: ["getListErrorFiles"],
        });
    }

    const { mutateAsync: asignarCodigos } = useMutation({
        mutationKey: ["conciliacionAsignarCodigos"],
        mutationFn: async () => {
            setLoader(true);
            return await conciliacionAsignarCodigos({
                fileName: "",
                usuario: user
            });
        },
        onSuccess: (response) => {
            toast.success(
                "Reproceso de carga exitoso"
            );
            reload();
        },
        onError: (error) => {
            toast.error(error.message || "Error al reprocesar");
        },
        onSettled: () => {
            setLoader(false);
        },
    });

    const reprocess = async () => {
        await asignarCodigos();
    }

    return {
        reload,
        reprocess
    }
}
