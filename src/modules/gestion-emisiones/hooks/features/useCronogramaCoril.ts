import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import {
  getDescargarPlantillaCorilActual,
  postDescargarPlantillaCoril,
  postLeerExcelCoril,
} from "modules/gestion-emisiones/services/emisiones.service";

export const useCronogramaCoril = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [archivoNombre, setArchivoNombre] = useState("");
  const [errorExcel, setErrorExcel] = useState("");

  const descargarPlantillaActual = async (nemonico: string) => {
    setIsDownloading(true);
    setErrorExcel("");
    try {
      const res = await getDescargarPlantillaCorilActual(nemonico);
      const blob = res.data;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Cronograma_Actual_CORIL.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Error al descargar plantilla actual";
      setErrorExcel(msg);
      toast.error(msg, { position: "top-right" });
    } finally {
      setIsDownloading(false);
    }
  };

  const descargarPlantilla = async (datosEmision: any) => {
    setIsDownloading(true);
    setErrorExcel("");
    try {
      const res = await postDescargarPlantillaCoril(datosEmision);
      const blob = res.data;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Plantilla_Cronograma_CORIL.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      const respuesta = err?.response?.data;
      const detalle = respuesta?.errors?.length
        ? respuesta.errors.join("\n")
        : respuesta?.message ||
          err?.message ||
          "No se pudo generar la plantilla. Verifica los datos generales y de comisión.";
      setErrorExcel(detalle);
      toast.error(detalle, { position: "top-right" });
    } finally {
      setIsDownloading(false);
    }
  };

  const subirPlantilla = async (
    archivo: File,
    totalEmision: number,
  ): Promise<any[] | null> => {
    setIsUploading(true);
    setErrorExcel("");
    try {
      const res: any = await postLeerExcelCoril(archivo, totalEmision);
      const filas = res?.data ?? res;
      setArchivoNombre(archivo.name);
      return filas;
    } catch (err: any) {
      const respuesta = err?.response?.data;
      const detalle = respuesta?.errors?.length
        ? respuesta.errors.join("\n")
        : respuesta?.message ||
          err?.message ||
          "Error al leer el Excel subido.";
      setErrorExcel(detalle);
      setArchivoNombre("");
      toast.error(detalle, { position: "top-right" });
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const limpiar = useCallback(() => {
    setArchivoNombre("");
    setErrorExcel("");
  }, []);

  return {
    isDownloading,
    isUploading,
    archivoNombre,
    errorExcel,
    descargarPlantilla,
    descargarPlantillaActual,
    subirPlantilla,
    limpiar,
  };
};
