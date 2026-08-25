import { useModal } from "@global/hooks/useModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { changeStatusAssetManagement, downloadPatrimonyReport, downloadPatrimonyReportAll, getBatchResult, registerMassiveAssetManagement } from "../../services/asset-management.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useQueryParamsAssetStore } from "../../store/useQueryParamsAssetStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { FilterAssetSchema, filterAssetSchema } from "../../schemas/filter-asset.schema";
import { useGetCompaniesListPatrimony } from "modules/asset-management/hooks/useGetCompaniesListPatrimony";
import { useEffect, useState } from "react";
import { useRowSelectStore } from "../../store/useRowSelectStore";
import { ChangeStatusAssetManagementRequest } from "../../interface/asset-management.interface";

export const useFilterBoxAssetManagement = () => {
	const { control, formState: { isValid }, handleSubmit, reset, getValues } = useForm<FilterAssetSchema>({
		resolver: yupResolver(filterAssetSchema),
		defaultValues: {
			company: ""
		}
	});
	const newRegisterModalMethods = useModal(); 
	const registerMassiveModalMethods = useModal();

	const { companiesList, isFetchingCompanies } = useGetCompaniesListPatrimony();

  const [filteredCompanies, setFilteredCompanies] = useState<typeof companiesList>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  
	const setLoader = useLoaderStore((state) => state.setLoader);
	const setBodyRequest = useQueryParamsAssetStore((state) => state.setBodyRequest);
	const setUrlParams = useQueryParamsAssetStore((state) => state.setUrlParams);

	const [progressOpen, setProgressOpen] = useState(false);
	const [progressBatchId, setProgressBatchId] = useState<number | null>(null);

	const handleCloseProgress = () => {
		setProgressOpen(false);
		setProgressBatchId(null);
	};
	

	const { mutateAsync: registerMassive } = useMutation({
    mutationFn: (body: FormData) => {
      setLoader(true);
      return registerMassiveAssetManagement(body);
    },
    onSuccess: (response) => {
      const batchId = response.data;
      setProgressOpen(true);
      setProgressBatchId(Number(batchId));
    },
    onError: (error: any) => {
      toast.error(error?.message || "Error al iniciar la carga masiva");
    },
    onSettled: () => {
      setLoader(false);
      registerMassiveModalMethods.closeModal();
    },
  });

	const onSubmit = (data: FilterAssetSchema) => {
		const companyCode = data.company && typeof data.company === "object"? (data.company as { value: number }).value: data.company ?? null;
		setBodyRequest({ company: String(companyCode) });
	};

	const handleRegisterMassive = async (file: File[]) => { 
		const companyRaw = getValues("company");
		const companyCode = companyRaw && typeof companyRaw === "object"? (companyRaw as { value: number }).value: companyRaw ?? "";
		const formData = new FormData();
		formData.append("companyCode", String(companyCode));
		formData.append("file", file[0]);
		await registerMassive(formData);
	};

	const handleClean = () => {
		reset();
    setSearchTerm("");
    setFilteredCompanies([]);
		setBodyRequest({ company: "" });
		setUrlParams({ page: 1, size: 5 });
	};

	type BatchStatus = "PENDING" | "PROCESSING" | "SUCCESS" | "FAILED" | "PARTIAL_SUCCESS";
  type BatchResult = {
    status: BatchStatus;
    totalRows?: number;
    processedCount?: number;
    successCount: number;
    errorCount: number;
    errorReportUrl?: string;
  };

  type AssetImportBatchDTO = {
    status: string;
    totalRows?: number;
    total?: number;
    processedCount?: number;
    processed?: number;
    successCount?: number;
    ok?: number;
    errorCount?: number;
    errors?: number;
    errorReportUrl?: string;
    errorFileUrl?: string;
  };

  const toBatchStatus = (s: string): BatchStatus => {
    const up = (s || "").toUpperCase().trim();
    if (up === "PENDING") return "PENDING";
    if (up === "PROCESSING") return "PROCESSING";
    if (up === "SUCCESS") return "SUCCESS";
    if (up === "FAILED") return "FAILED";
    if (up === "PARTIAL_SUCCESS" || up === "PARTIAL-SUCCESS" || up === "PARTIALSUCCESS") {
      return "PARTIAL_SUCCESS";
    }
    return "PROCESSING";
  };

	const fetchBatchResult = async (id: number): Promise<{ data: BatchResult }> => {
    const res = await getBatchResult(id);
    const d = res.data as AssetImportBatchDTO;

    const mapped: BatchResult = {
      status: toBatchStatus(d.status),
      totalRows: d.totalRows ?? d.total,
      processedCount: d.processedCount ?? d.processed,
      successCount: d.successCount ?? d.ok ?? 0,
      errorCount: d.errorCount ?? d.errors ?? 0,
      errorReportUrl: d.errorReportUrl ?? d.errorFileUrl,
    };

    return { data: mapped };
  };

  const handleDownloadReport = async () => {
    const companyRaw = getValues("company");
    const companyCode = companyRaw && typeof companyRaw === "object"? (companyRaw as { value: number }).value: companyRaw ?? "";
    try {
      setLoader(true);
      await downloadPatrimonyReport(Number(companyCode), "pdf");
      toast.success("Reporte descargado correctamente");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(`Error al generar el reporte: ${error.message}`);
      } else {
        toast.error("Error desconocido al generar el reporte");
      }
    } finally {
      setLoader(false);
    }
  };

  const handleDownloadReportPdf = async () => {
    const companyRaw = getValues("company");
    const companyCode = companyRaw && typeof companyRaw === "object"? (companyRaw as { value: number }).value: companyRaw ?? "";
    try {
      setLoader(true);
      await downloadPatrimonyReport(Number(companyCode), "pdf");
      toast.success("Reporte descargado correctamente");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(`Error al generar el reporte: ${error.message}`);
      } else {
        toast.error("Error desconocido al generar el reporte");
      }
    } finally {
      setLoader(false);
    }
  };

  const handleDownloadReportExcel = async () => {
    const companyRaw = getValues("company");
    const companyCode = companyRaw && typeof companyRaw === "object"? (companyRaw as { value: number }).value: companyRaw ?? "";
    try {
      setLoader(true);
      await downloadPatrimonyReport(Number(companyCode), "excel");
      toast.success("Reporte descargado correctamente");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(`Error al generar el reporte: ${error.message}`);
      } else {
        toast.error("Error desconocido al generar el reporte");
      }
    } finally {
      setLoader(false);
    }
  };

  const handleDownloadReportExcelAll = async () => {
    try {
      setLoader(true);
      await downloadPatrimonyReportAll("excel");
      toast.success("Reporte descargado correctamente");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(`Error al generar el reporte: ${error.message}`);
      } else {
        toast.error("Error desconocido al generar el reporte");
      }
    } finally {
      setLoader(false);
    }
  };

  const selectedAssets = useRowSelectStore((s) => s.selectedAssets);
  const clearSelectedAssets = useRowSelectStore((s) => s.clearSelectedAssets);
  const hasSelection = selectedAssets && selectedAssets.length > 0;

  const queryClient = useQueryClient();

  const handleExcuteCambioMasivo = async () => {
    if (!hasSelection || !selectedAssets || selectedAssets.length === 0) {
      toast.info("Seleccione al menos un activo para ejecutar el cambio masivo.");
      return;
    }

    const companyRaw = getValues("company");
    const companyCode = companyRaw && typeof companyRaw === "object"
      ? (companyRaw as { value: number }).value
      : companyRaw ?? "";

    if (!companyCode) {
      toast.error("Debe seleccionar una empresa antes de ejecutar el cambio masivo.");
      return;
    }

    const newStatus = "OPERATIVO";

    const body: ChangeStatusAssetManagementRequest = {
      subCodes: selectedAssets.map(String),
      newStatus,
      companyId: Number(companyCode),
    };

    try {
      setLoader(true);
      await changeStatusAssetManagement(body);
      toast.success("Cambio de estado masivo ejecutado correctamente.");
      if (typeof clearSelectedAssets === "function") {
        clearSelectedAssets();
      } else if (typeof useRowSelectStore.getState === "function") {
        useRowSelectStore.getState().clearSelectedAssets?.();
      }
      queryClient.invalidateQueries({
        queryKey: ["get-patrimonies-list-asset-management"],
      });
    } catch (error: any) {
      toast.error(error?.message || "Error al ejecutar el cambio masivo.");
    } finally {
      setLoader(false);
    }
  };

  const handleSearchCompanies = (term: string) => {
    setSearchTerm(term);
    if (term.length >= 2) {
      setIsSearching(true);
    }
  };

  useEffect(() => {
    if (!searchTerm || searchTerm.length < 2) {
      setFilteredCompanies([]);
      setIsSearching(false);
      return;
    }

    const filtered = companiesList.filter((company) =>
      company.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCompanies(filtered);
    setIsSearching(false);
  }, [searchTerm, companiesList]);

	return {
		control,
		isValid,
		handleSubmit: handleSubmit(onSubmit),
		newRegisterModalMethods,
		registerMassiveModalMethods,
		handleRegisterMassive,
		companiesList,
		handleClean,
		progressOpen,
    progressBatchId,
    handleCloseProgress,
    fetchBatchResult,
    handleDownloadReport,
    handleDownloadReportPdf,
		handleDownloadReportExcel,
    handleDownloadReportExcelAll,
    selectedAssets,
    hasSelection,
    handleExcuteCambioMasivo,

    filteredCompanies,
    isFetchingCompanies,
    isSearching,
    handleSearchCompanies,
    searchTerm,
	};
};
