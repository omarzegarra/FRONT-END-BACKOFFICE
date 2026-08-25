import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { updateExpirationManageState } from "../services/client-fundexp.service";
import { IExpirationStateRequest } from "../interfaces/client-fundexp.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useUpdateExpirationManageState = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const user = useAuthStore((state) => state.user);

    const { mutateAsync: updateExpirationManageStateAsync } = useMutation({
        mutationFn: async (request: IExpirationStateRequest) => {
            setLoader(true);
            const response = await updateExpirationManageState({
                ...request , 
                username: user
            });
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["getClientFundExpiration"]
            })
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        updateExpirationManageStateAsync
    };
}
