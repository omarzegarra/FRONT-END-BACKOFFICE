import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IConvocatoriaResponse } from "../../nomina-previo/interface/asistencia-prev.interface";
import { updateRepresentationAsist } from "../service/monitor-event.service";
import { toast } from "react-toastify";

export const useCalculateQuorum = () => {
    
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateRepreAsync } = useMutation({
        mutationFn: async (body: IConvocatoriaResponse) => {
            setLoader(true);
            const response = await updateRepresentationAsist(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getAttendanceRealTime"]
            });
            queryClient.invalidateQueries({
                queryKey: ["getCurrentQuorum"]
            });
            toast.success(data.message);
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        updateRepreAsync
    };
}