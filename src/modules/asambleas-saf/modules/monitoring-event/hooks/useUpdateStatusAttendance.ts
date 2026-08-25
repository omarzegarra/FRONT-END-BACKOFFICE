import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateStatusAsistant } from "../service/monitor-event.service";
import { toast } from "react-toastify";


export const useUpdateStatusAttendance = () => {
    
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync } = useMutation({
        mutationFn: async (convocationId: number) => {
            setLoader(true);
            const response = await updateStatusAsistant(convocationId);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getAttendanceRealTime"]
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
        mutateAsync
    };
}