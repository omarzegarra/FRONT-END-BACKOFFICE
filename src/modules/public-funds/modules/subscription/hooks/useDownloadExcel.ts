import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadListSubscriptionsExcel } from "../services/subscription.service";
import { IDownloadListSubscriptionExcel } from "../interfaces/subscription.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFilterParamsSubscriptionFund } from "../store/useFilterParamsSubscriptionFund";
import { useSubscriptionContext } from "../provider/SubscriptionFundProvider";


export const useDownloadExcel = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const {code: codUsu} = useAuthStore();
    const { placementType } = useSubscriptionContext()
    const { bodyRequest: request } = useFilterParamsSubscriptionFund();
    
    const { mutateAsync: downloadExcel, isPending: isPendingDownloadExcel } = useMutation({
        mutationFn: (data: IDownloadListSubscriptionExcel) => {
            setLoader(true);
            return downloadListSubscriptionsExcel(data);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "excel.xls";

            downloadFile(data.data, fileName);
            toast.success('Se ha descargado el archivo.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const handleDownloadExcel = async (extraCols: boolean) => {
        await downloadExcel({
            codusu: codUsu,
            estado: request.estado,
            extraCols: extraCols,
            fechaInv: request.fechaInv,
            fechaReg: request.fechaReg,
            fondo: request.fondo,
            participe: request.participe,
            tipoColocacion: placementType
        })
    }

    return {
        downloadExcel : handleDownloadExcel,
        isPendingDownloadExcel
    };
}