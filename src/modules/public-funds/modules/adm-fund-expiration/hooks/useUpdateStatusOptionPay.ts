import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IUpdateStatusOptionConfigRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateStatusOptionPayment } from "../services/fund-expiration.service";
import { toast } from "react-toastify";

export const useUpdateStatusOptionPay = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: updateStatusOptionAsync } = useMutation({
        mutationFn: async (body: IUpdateStatusOptionConfigRequest) => {
            setLoader(true);
            const response = await updateStatusOptionPayment(body)             
            
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListPaymentOptions"]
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
        updateStatusOptionAsync
    };
}