import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { uploadVoucher } from "../services/client-fundexp.service";
import { IVoucherRequest } from "../interfaces/client-fundexp.interface";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useVoucherStore } from "../store/useVoucherStore";

export const useSaveDeposit = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const pushDeposit = useVoucherStore(state => state.pushDeposit);

    const { mutateAsync: saveDepositAsync } = useMutation({
        mutationFn: async (body: IVoucherRequest) => {
            setLoader(true);
            const response = await uploadVoucher(body);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            pushDeposit(data.data.id);
            queryClient.invalidateQueries({
                queryKey:["getVouchersByDepositIds"]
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
        saveDepositAsync
    };
}
