import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { eliminarPuntoAgenda } from "../../service/puntos-agenda.service";
import { usePuntosAgendaContext } from "../../provider/PuntosAgendaProvider";

export const useModalDeletePuntoAgenda = (id: string) => {
    const { modalDeletePuntoAgenda: { closeModal } } = usePuntosAgendaContext();

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();


    const { mutateAsync } = useMutation({
        mutationFn: (id: string) => {
            setLoader(true);
            return eliminarPuntoAgenda(id);
        },
        onSuccess: (data) => {
            toast.success(data.message);
            closeModal();
            queryClient.invalidateQueries({ queryKey: ['getListPuntosAgenda'] });
            queryClient.invalidateQueries({ queryKey: ["saf-list-fund-agenda"] });
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const onSubmit = async () => {
        await mutateAsync(id);
    };

    return {
        onSubmit
    };
};
