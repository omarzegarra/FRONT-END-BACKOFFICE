import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { saveInstallationReportCsv, downloadInstallationReportCsv } from "../service/monitor-event.service";
import { toast } from "react-toastify";

export const useInstallationReport = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: saveInstallationAsync } = useMutation({
        mutationFn: async (convocationId: number) => {
            setLoader(true);
            const response = await saveInstallationReportCsv(convocationId);
            return response;
        },
        onSuccess: (data) => {
            // Tu endpoint de Java devuelve un String, por lo que mostramos ese mensaje de éxito
            toast.success(typeof data === 'string' ? data : "Instalación guardada exitosamente");
        },
        onError: (error: any) => {
            toast.error(error.message || "Error al guardar la instalación");
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutateAsync: downloadInstallationAsync } = useMutation({
        mutationFn: async (convocationId: number) => {
            setLoader(true);
            const response = await downloadInstallationReportCsv(convocationId);
            return response;
        },
        onSuccess: (response) => {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            
            // Intentar extraer el nombre que envías desde el backend en el header
            let fileName = "reporte_instalacion.csv";
            const disposition = response.headers?.['content-disposition'];
            if (disposition && disposition.includes('filename=')) {
                fileName = disposition.split('filename=')[1].replace(/['"]/g, '');
            }
            
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            
            toast.success("Archivo descargado correctamente");
        },
        onError: (error: any) => {
            toast.error(error.message || "Error al descargar el archivo");
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        saveInstallationAsync,
        downloadInstallationAsync
    };
};