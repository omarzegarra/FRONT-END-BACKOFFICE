import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IGeneralConfigResp } from "../interface/setup-fund.interface";
import { saveGeneralConfig } from "../service/setupfund.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { REGIMEN_TYPE } from "../const/SetupFundConst";
import { useSetupFundContext } from "../provider/SetupFundProvider";

export const useSaveGeneralConfig = () => {

    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { urlSearchPagParams } = useSetupFundContext();


    const { mutate: saveGenConfig, isSuccess: isSuccessSave } = useMutation({
        mutationKey: ["saveGeneralConfig"],
        mutationFn: async (genConfigFund: IGeneralConfigResp) => {
            setLoader(true);
            let response = await saveGeneralConfig(genConfigFund);
            return response.data
        },
        onSuccess: (data: IGeneralConfigResp) => {
            queryClient.invalidateQueries({
                queryKey: ["getListGenConfigFund", urlSearchPagParams, REGIMEN_TYPE.ALL.ID],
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
        saveGenConfig,
        isSuccessSave
    }

}