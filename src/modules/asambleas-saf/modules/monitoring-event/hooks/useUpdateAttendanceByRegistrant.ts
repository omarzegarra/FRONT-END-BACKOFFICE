import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAttendanceByRegistrant } from "../service/monitor-event.service";
import { IUpdAttendanceByRegistrantReq } from "../interface/monitor-event.interface";
import { toast } from "react-toastify";

export const useUpdateAttendanceByRegistrant = () => {
    
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateAttendanceRegistrant } = useMutation({
        mutationFn: async (request: IUpdAttendanceByRegistrantReq) => {
            setLoader(true);
            const response = await updateAttendanceByRegistrant(request);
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
        updateAttendanceRegistrant
    };
}