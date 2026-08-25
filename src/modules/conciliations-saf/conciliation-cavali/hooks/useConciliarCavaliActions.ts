import { queryClient } from "@global/providers";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { conciliarCavali, downloadExcelResult } from "../services/conciliation-cavali.service";
import { downloadFile } from "@global/utils/donwloadFile.util";


export const useConciliarCavaliActions = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const reload = () => {
        queryClient.invalidateQueries({
            queryKey: ["getConciliationsDetailedList"],
        });
        queryClient.invalidateQueries({
            queryKey: ["getConciliationsSummaryList"],
        });
    }

    const { mutateAsync: conciliacionCavali } = useMutation({
        mutationKey: ["conciliacionCavali"],
        mutationFn: async () => {
            setLoader(true);
            return await conciliarCavali();
        },
        onSuccess: (response) => {
            toast.success(
                "Conciliacion exitosa"
            );
            reload();
        },
        onError: (error) => {
            toast.error(error.message || "Error al conciliar");
        },
        onSettled: () => {
            setLoader(false);
        },
    });


    const conciliar = async () => {
        await conciliacionCavali();
    }

    const { mutateAsync: getExcelResultConciliation } = useMutation({
        mutationKey: ["exportarResultadosConciliacionSaf"],
        mutationFn: async () => {
            setLoader(true);
            return await downloadExcelResult();
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
    
            const fileName =
            fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "resultados-conciliacion.xlsx";
    
            downloadFile(data.data, fileName);

            toast.success(
                "Descarga de Excel exitosa"
            );
        },
        onError: (error) => {
            toast.error(error.message || "Error al descargar el archivo");
        },
        onSettled: () => {
            setLoader(false);
        },
    });

    const exportarExcel = async() => {
        await getExcelResultConciliation();
    }

    return {
        reload,
        conciliar,
        exportarExcel
    }
}
