import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IFundExpAccountsResponse } from "../interfaces/fund-expiration.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { saveBankAccountFundConfig, updateBankAccountFundConfig } from "../services/fund-expiration.service";
import { toast } from "react-toastify";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";

export const useUpsertBankAccountFund = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { modalAccFundExpForm } = useFundExpirationContext()

    const { mutateAsync: saveBankAccountFundAsync } = useMutation({
        mutationFn: async (body: IFundExpAccountsResponse) => {
            setLoader(true);
            const response = !!body.id ? await updateBankAccountFundConfig(body) : await saveBankAccountFundConfig(body)             
            
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getListAccountsFundExp"]
            });
            toast.success(data.message);
            modalAccFundExpForm.closeModal()
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        saveBankAccountFundAsync
    };
}