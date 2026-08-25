import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { exportPurchaseSaleOperations } from "../services/client-fundexp.service";

export const useExportTransfersByFundExp = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: exportTransfersFundExpAsync } = useMutation({
        mutationFn: (fundProcessId: string) => {
            setLoader(true);
            return exportPurchaseSaleOperations(fundProcessId);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "transfers_fund_report.xls";

            downloadFile(data.data, fileName);
            toast.success('Se ha exportado la información satisfactoriamente.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        exportTransfersFundExpAsync
    };
}