import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { migrateToInvestment } from "../services/client-fundexp.service";

export const useMigrateToInvestment = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: migrateToInvestmentAsync } = useMutation({
        mutationFn: async (clientManageIds: number[]) => {
            setLoader(true);
            const response = await migrateToInvestment(clientManageIds);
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
        migrateToInvestmentAsync
    };
}
