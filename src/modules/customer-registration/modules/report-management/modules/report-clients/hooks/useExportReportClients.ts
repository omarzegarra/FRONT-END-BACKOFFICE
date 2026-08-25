"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { exportReportClients } from "../service/report-clients.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { IReportClientsRequest } from "../interface/report-clients.interface";

export const useExportReportClients = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onExport } = useMutation({
    mutationKey: ["export-report-clients"],
    mutationFn: async (params: IReportClientsRequest) => {
      setLoader(true);
      const response = await exportReportClients(params);
      return response;
    },
    onSuccess: (response) => {
      downloadFile(response);
      toast.success("Reporte exportado correctamente");
    },
    onError: (error) => {
      toast.error(error.message || "Error al exportar el reporte");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return { onExport };
};
