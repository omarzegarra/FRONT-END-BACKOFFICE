import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { IClientFundExpFiltersRequest } from "../interfaces/client-fundexp.interface";
import { exportFundExpClients } from "../services/client-fundexp.service";

export const useExportFundExpClient = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: exportFundExpAsync } = useMutation({
        mutationFn: (request: IClientFundExpFiltersRequest) => {
            setLoader(true);
            return exportFundExpClients(request);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "fundexp_clients_audit.xls";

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
        exportFundExpAsync
    };
}