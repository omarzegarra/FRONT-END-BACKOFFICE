import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IOptionPaySaveRequest } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { updateOptionPayment } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpdateOptionPayConfig = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { modalFormOptionPay } = useFundExpirationContext()

    const { mutateAsync: updateOptionPaymentAsync } = useMutation({
        mutationFn: async (request: IOptionPaySaveRequest) => {
            setLoader(true);
            const response = await updateOptionPayment(request);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListPaymentOptions"]
            });
            toast.success(data.message);
            modalFormOptionPay.closeModal()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        updateOptionPaymentAsync
    };
}