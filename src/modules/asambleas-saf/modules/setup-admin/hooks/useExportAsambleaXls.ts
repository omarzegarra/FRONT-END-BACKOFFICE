import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { exportAsambleaXls } from "../service/setup-asamblea.service";
import { IAsambleaFiltersReq } from "../interface/setup-asamblea.interface";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useExportAsambleaXls = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: downloadAsamExcel} = useMutation({
        mutationFn: (request: IAsambleaFiltersReq) => {
            setLoader(true);
            return exportAsambleaXls(request);
        },
        onSuccess: (data) => {
            downloadFile(data.data, "asambleas-report.xls");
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
        downloadAsamExcel
    };
}