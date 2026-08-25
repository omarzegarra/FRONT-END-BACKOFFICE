import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAsambleaRegistrantesContext } from "../provider/AsambleaRegistrantesProvider";
import { registerToWebinarMasivo } from "../service/asistentes.service";

export const useRegisteToWebinarMasivo = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { resetSelectedRegistrante } = useAsambleaRegistrantesContext();

    const { mutateAsync } = useMutation({
        mutationFn: async (body: number[]) => {
            setLoader(true);
            const response = await registerToWebinarMasivo(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getRegistrantesAsamblea"]
            });
            toast.success(data.message);
            resetSelectedRegistrante()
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