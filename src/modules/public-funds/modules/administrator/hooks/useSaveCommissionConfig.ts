import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSetupFundContext } from "../provider/SetupFundProvider";
import { saveCommissionConfig } from "../service/setupfund.service";
import { ICommissionResp } from "../interface/setup-fund.interface";
import { REGIMEN_TYPE } from "../const/SetupFundConst";
import { toast } from "react-toastify";

export const useSaveCommissionConfig = () => {

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { urlSearchPagParams2 } = useSetupFundContext();


    const { mutate: saveCommConfig, isSuccess: isSuccessSave } = useMutation({
        mutationKey: ["saveCommissionConfig"],
        mutationFn: async (commConfigFund: ICommissionResp) => {
            setLoader(true);
            let response = await saveCommissionConfig(commConfigFund);
            return response.data
        },
        onSuccess: (data: ICommissionResp) => {
            queryClient.invalidateQueries({
                queryKey: ["getListCommissionsFund", urlSearchPagParams2, REGIMEN_TYPE.ALL.ID],
                exact: true
            });
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        saveCommConfig,
        isSuccessSave
    }

}