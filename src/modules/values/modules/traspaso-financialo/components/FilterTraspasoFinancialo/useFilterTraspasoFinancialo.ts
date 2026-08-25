import { useForm } from "react-hook-form";
import { useModal } from "@global/hooks/useModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { useGetRequiredQuery } from "modules/values/hooks/useGetRequiredQuery";
import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { processInvoices, exportInvoicesExcel, checkProcessStatus, downloadInvoicesCavali, downloadInvoicesCavaliId, obtenerEstadosProceso } from "modules/values/services/traspaso-financialo.service";
import { toast } from "react-toastify";

interface FilterTraspasoForm {
  company: string;
  customer: string;
  dateStart: string;
  dateEnd: string;
  isin: string;
  required: string;
  letterNumber: string;
  valueNumber: string;
  invoiceState: string;
  observaciones: string;
}

const INITIAL_VALUES: FilterTraspasoForm = {
  company: "",
  customer: "",
  dateStart: "",
  dateEnd: "",
  isin: "",
  required: "",
  letterNumber: "",
  valueNumber: "",
  invoiceState: "",
  observaciones: "",
};

export const useFilterTraspasoFinancialo = (onSearch?: (filters: any) => void, invoiceState?: string) => {
  const [seachCustomer, setSeachCustomer] = useState("");
  const [searchRequired, setSearchRequired] = useState("");
  const [showRetry, setShowRetry] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const setLoader = useLoaderStore((state) => state.setLoader);
  const queryClient = useQueryClient();
  const { selectRow, resetSelectRow } = useRowSelection();

  const { control, handleSubmit, watch, reset } = useForm<FilterTraspasoForm>({
    defaultValues: INITIAL_VALUES,
  });

  const company = watch("company");
  const dateStart = watch("dateStart");
  const watchAllFields = watch();

  const { dataCompanyPermission, isFetchingCompanyPermission } = useCompanyPermission();
  const { dataCustomers, isFetchingCustomers } = useCustomers(company, seachCustomer);
  const { dataRequired, isFetchingRequired } = useGetRequiredQuery({ searchRequired, company });

  const handleResetForm = () => reset(INITIAL_VALUES);

  const approveModal = useModal();
  const rejectModal = useModal();

  const onSubmit = (data: FilterTraspasoForm) => {
    if (onSearch) {
      onSearch({
        customer: data.customer,
        dateStart: data.dateStart,
        dateEnd: data.dateEnd,
        required: data.required,
        letterNumber: data.letterNumber,
        valueNumber: data.valueNumber,
        isin: data.isin,
        invoiceState: data.invoiceState || invoiceState,
        observaciones: data.observaciones,
      });
    }
  };

  const buildRequestBody = () => {
    const body: any = {
      codigoCliente: watchAllFields.customer ? Number(watchAllFields.customer) : undefined,
      fechaDesde: watchAllFields.dateStart || undefined,
      fechaHasta: watchAllFields.dateEnd || undefined,
      codObligado: watchAllFields.required ? Number(watchAllFields.required) : undefined,
      numCarta: watchAllFields.letterNumber || undefined,
      numValor: watchAllFields.valueNumber || undefined,
      idIsin: watchAllFields.isin || undefined,
      estadoFacturaInterno: watchAllFields.invoiceState || invoiceState || undefined,
      observaciones: watchAllFields.observaciones || undefined,
    };
    Object.keys(body).forEach((key) => body[key] === undefined && delete body[key]);
    return body;
  };

  const { data: processStates = [] } = useQuery({
    queryKey: ["invoice-states-process"],
    queryFn: async () => {
      const response = await obtenerEstadosProceso();
      const data = response?.data || response;
      if (!Array.isArray(data)) return [];
      return data.map((item: any) => ({
        label: item.descripcion || item.description || String(item.codigo || item.id),
        value: item.codigo ? String(item.codigo) : String(item.id),
      }));
    },
    staleTime: 5 * 60 * 1000,
  });

  const { mutateAsync: onExportExcel, isPending: isPendingExcel } = useMutation({
    mutationKey: ["exportInvoicesExcel"],
    mutationFn: () => {
      setLoader(true);
      return exportInvoicesExcel(buildRequestBody());
    },
    onSuccess: (data) => {
      const url = window.URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = "traspaso_financialo.xlsx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al exportar a Excel");
    },
    onSettled: () => setLoader(false),
  });

  const pollProcessStatus = async (processId: number) => {
    return new Promise<any>((resolve, reject) => {
      let attempts = 0;
      const interval = setInterval(async () => {
        try {
          attempts++;
          const response = await checkProcessStatus(processId);
          const data = response?.data;
          const status = data?.status;
          const message = data?.message;
          const total = data?.total ?? 0;
          const approved = data?.approved ?? 0;
          const failed = data?.failed ?? 0;

          toast.info(`Procesando... Total: ${total} | Exitosos: ${approved} | Fallidos: ${failed}`);

          if (status === "CO") {
            clearInterval(interval);
            resolve(data);
          } else if (status === "ER") {
            clearInterval(interval);
            reject(new Error(message || "Ocurrió un error en el procesamiento masivo de las facturas."));
          } else if (attempts > 60) {
            clearInterval(interval);
            reject(new Error("Tiempo de espera agotado. El proceso sigue ejecutándose en segundo plano."));
          }
        } catch (error) {
          clearInterval(interval);
          reject(error);
        }
      }, 2000);
    });
  };

  const { mutateAsync: retryExport, isPending: isRetrying } = useMutation({
    mutationKey: ["retryExportCavali"],
    mutationFn: async () => {
      if (!pendingId) throw new Error("No hay ID de búsqueda para reintentar.");
      setLoader(true);
      const blob = await downloadInvoicesCavaliId(pendingId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cavali_invoices.xlsx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    },
    onSuccess: () => {
      toast.success("Exportación a Cavali completada.");
      setShowRetry(false);
      setPendingId(null);
    },
    onError: (err: any) => {
      toast.error(err.message ?? "Error al reintentar la exportación.");
    },
    onSettled: () => setLoader(false),
  });

  const { mutateAsync: exportCavali, isPending: isExporting } = useMutation({
    mutationKey: ["exportInvoicesCavali"],
    mutationFn: async () => {
      setLoader(true);
      const response = await downloadInvoicesCavali(buildRequestBody());
      const { status, message, data } = response as any;
      if (status === "PENDING") {
        setPendingId(data?.idSearch ?? null);
        setShowRetry(true);
        toast.info(message ?? "Cavali está procesando la solicitud.");
      } else if (status === "SUCCESS") {
        const url = window.URL.createObjectURL(response);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cavali_invoices.xlsx";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        toast.success("Exportación a Cavali completada.");
      } else {
        toast.error(message ?? "Respuesta inesperada del servicio.");
      }
    },
    onError: (err: any) => {
      toast.error(err.message ?? "Error al exportar a Cavali.");
    },
    onSettled: () => setLoader(false),
  });

  const { mutateAsync: onApprove, isPending: isPendingApprove } = useMutation({
    mutationKey: ["approveInvoices"],
    mutationFn: () => {
      setLoader(true);
      return processInvoices({
        listInvoice: selectRow.map((item: any) => Number(item.id)),
        approved: true,
      });
    },
    onSuccess: async (response) => {
      resetSelectRow();
      const processId = response?.data?.processId;
      if (!processId) {
        toast.success("Procesamiento encolado");
        queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
        setLoader(false);
        return;
      }
      toast.info("Procesando facturas en segundo plano...");
      queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
      try {
        const result = await pollProcessStatus(processId);
        toast.success(`Facturas aprobadas. Total: ${result?.total || 0}, Exitosos: ${result?.approved || 0}, Fallidos: ${result?.failed || 0}`);
      } catch (error: any) {
        toast.error(error.message || "Error al procesar las facturas");
      } finally {
        queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
        setLoader(false);
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al aprobar las facturas");
      setLoader(false);
    },
  });

  const { mutateAsync: onReject, isPending: isPendingReject } = useMutation({
    mutationKey: ["rejectInvoices"],
    mutationFn: () => {
      setLoader(true);
      return processInvoices({
        listInvoice: selectRow.map((item: any) => Number(item.id)),
        approved: false,
      });
    },
    onSuccess: async (response) => {
      resetSelectRow();
      const processId = response?.data?.processId;
      if (!processId) {
        toast.success("Rechazo encolado");
        queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
        setLoader(false);
        return;
      }
      toast.info("Rechazando facturas en segundo plano...");
      queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
      try {
        const result = await pollProcessStatus(processId);
        toast.success(`Facturas rechazadas. Total: ${result?.total || 0}, Exitosos: ${result?.approved || 0}, Fallidos: ${result?.failed || 0}`);
      } catch (error: any) {
        toast.error(error.message || "Error al rechazar las facturas");
      } finally {
        queryClient.invalidateQueries({ queryKey: ["get-facturas-traspaso"] });
        setLoader(false);
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Error al rechazar las facturas");
      setLoader(false);
    },
  });

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    isFetchingCustomers,
    setSeachCustomer,
    seachCustomer,
    dataRequired,
    isFetchingRequired,
    setSearchRequired,
    company,
    dateStart,
    handleResetForm,
    watchAllFields,
    onExportExcel,
    isPendingExcel,
    approveModal,
    rejectModal,
    selectRow,
    onApprove,
    isPendingApprove,
    onReject,
    isPendingReject,
    exportCavali,
    isExporting,
    showRetry,
    retryExport,
    isRetrying,
    processStates,
  };
};
