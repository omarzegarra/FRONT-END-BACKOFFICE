import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAsistenciaPreviewContext } from "../provider/AsistenciaPreviewProvider";
import { exportAttendancePrevExcel } from "../service/asistencia-preview.service";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useExportExcelPrevNomina = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const { asistenciaPrevFiltersBody} = useAsistenciaPreviewContext();
    
    
    const { mutateAsync: exportPrevNominaAsync} = useMutation({
        mutationFn: () => {
                    setLoader(true);
                    return exportAttendancePrevExcel(asistenciaPrevFiltersBody);
                },
                onSuccess: (data) => {
                    const fileNameComplete = data.headers["content-disposition"] || "";
        
                    const fileName =
                        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "previo_nomina_audit.xls";
        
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
        exportPrevNominaAsync
    };
}