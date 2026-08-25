import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { exportSetupInfoXls } from "../service/setupfund.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useDownloadExcelSetupFund = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: downloadExcel, isPending: isPendingDownloadExcel } = useMutation({
        mutationFn: (regimeType: string) => {
            setLoader(true);
            return exportSetupInfoXls(regimeType);
        },
        onSuccess: (data) => {
            downloadFile(data.data, "excel-setup-fund.xls");
            toast.success('Se ha descargado el archivo.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        downloadExcel,
        isPendingDownloadExcel
    };
}