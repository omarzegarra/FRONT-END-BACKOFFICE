import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { deleteVoucherByIds } from "../services/client-fundexp.service";
import { toast } from "react-toastify";

export const useDeleteVoucherByIds = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: deleteVoucherByIdsAsync } = useMutation({
        mutationFn: async (depositIds: number[]) => {
            setLoader(true);
            const response = await deleteVoucherByIds(depositIds);
            return response;
        },
        onSuccess: (data) => {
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
        deleteVoucherByIdsAsync
    };
}
