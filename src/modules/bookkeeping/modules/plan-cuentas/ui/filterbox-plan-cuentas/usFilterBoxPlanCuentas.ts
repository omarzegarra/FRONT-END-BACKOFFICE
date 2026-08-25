import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { planCuentasSchema, PlanCuentasSchema } from "../../schema/plan-cuentas.schema";
import { FILTERS_PLAN_CUENTAS_DEFAULT } from "../../const";
import { usePlanCuentasParams } from "../../store/usePlanCuentasParams";
import { usePatrimonios } from "modules/bookkeeping/modules/dinamica-contable/hooks/usePatrimonios";
import { useZona } from "../../hooks/useZona";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { PlanCuentasReportFormat, PlanCuentasReportType } from "../../interface/planCuentas.interface";
import { downloadPlanCuentasComparativoCierreReport, downloadPlanCuentasEstadoReport, downloadPlanCuentasEstructuraJerarquicaReport, downloadPlanCuentasLibroDiarioReport, downloadPlanCuentasReporte, downloadPlanCuentasResumenCuentaMayorReport, downloadPlanCuentasSaldoCeroReport, downloadPlanCuentasSaldosMensualesReport, downloadPlanCuentasTipoReport } from "../../service/plan-cuentas.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { AccountingContext } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { getReportLibroDiarioNumeroDocumentoExportUrl, getReportLibroDiarioPdfUrl } from "modules/bookkeeping/modules/accounting-entries/services/accounting-entries.service";

export const useFilterBoxPlanCuentas = () => {

    const { control, handleSubmit, formState: { isValid }, reset, watch } = useForm<PlanCuentasSchema>({
        resolver: yupResolver(planCuentasSchema),
        defaultValues: {
            ...FILTERS_PLAN_CUENTAS_DEFAULT,
            // patrimonio: "PATRIM000",
            // zona: "1"
        }
    });

    const applyFilters = usePlanCuentasParams((state) => state.applyFilters);
    const resetState = usePlanCuentasParams((state) => state.resetState);

    const patrimonioSeleccionado = watch("patrimonio");

    const setLoader = useLoaderStore((state) => state.setLoader);

    const zonaSeleccionada = watch("zona");
    const tipoSeleccionado = watch("tipo");

    const [ formatoDescarga, setFormatoDescargar ] = useState<PlanCuentasReportFormat>("pdf");
    const descargarReporteModal = useModal();

    const previewModal = useModal();
    const [ previewContext, setPreviewContext ] = useState<AccountingContext | null>(null);

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        rawPatrimonios
    } = usePatrimonios();

    const tipoCuenta = [
        { label: "TODOS", value: "" },
        { label: "TITULO", value: "T" },
        { label: "MOVIMIENTO", value: "M" }
    ];

    const {
        zonasList,
        isFetchingZonas
    } = useZona(patrimonioSeleccionado);

    const handleDescargarPdf = () => {
        setFormatoDescargar("pdf");
        descargarReporteModal.openModal();
    };

    const handleDescargarExcel = () => {
        setFormatoDescargar("excel");
        descargarReporteModal.openModal();
    }

    const onSubmit = (data: PlanCuentasSchema) => {
        applyFilters(data);
    };

    const handleClean = () => {
        const defaultValues = {
            ...FILTERS_PLAN_CUENTAS_DEFAULT,
            // patrimonio: "PATRIM000",
            // zona: "1"
        };

        reset(defaultValues);
        resetState();
    };

    const handleVistaPrevia = () => {
        const raw = rawPatrimonios.find(p => p.schema === patrimonioSeleccionado);
        const now = new Date();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const year = now.getFullYear();

        setPreviewContext({
            companyCode: parseInt(raw?.codigo?? "0"),
            companyName: raw?.nombre?? "",
            periodo: `${month}/${year}`
        });
        previewModal.openModal();
    }

    const handleConfirmarDescarga = (tipo: PlanCuentasReportType, format: PlanCuentasReportFormat) => {
        const dispatch: Record<PlanCuentasReportType, (f: PlanCuentasReportFormat) => void> = {
            tipo: downloadTipoReport,
            resumenCuentaMayor: downloadResumenCuentaMayorReport,
            planCuentas: downloadPlanCuentasReport,
            estructuraJerarquica: downloadEstructuraJerarquicaReport,
            saldoCero: downloadSaldoCeroReport,
            estado: downloadEstadoReport,
            saldosMensuales: downloadSaldosMensualesReport,
            comparativoCierre: downloadComparativoCierreReport,
            libroDiario: downloadLibroDiarioReport,
        };
        dispatch[tipo](format);
    };

    const { mutate: downloadTipoReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasTipoReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                tipo: tipoSeleccionado || "TODAS",
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName = fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "cuentas-por-tipo";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadSaldosMensualesReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasSaldosMensualesReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "saldos-mensuales";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadSaldoCeroReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasSaldoCeroReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                soloMovimiento: tipoSeleccionado === "M",
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "saldo-cero";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadResumenCuentaMayorReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasResumenCuentaMayorReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                nivel: 2,
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "resumen-cuenta-mayor";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadPlanCuentasReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasReporte({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "plan-de-cuentas";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadEstructuraJerarquicaReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasEstructuraJerarquicaReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "estructura-jerarquica";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadEstadoReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasEstadoReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                estado: "TODAS",
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "cuentas-por-estado";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    const { mutate: downloadComparativoCierreReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);

            return downloadPlanCuentasComparativoCierreReport({
                patrimonio: patrimonioSeleccionado,
                zona: zonaSeleccionada,
                soloMovimiento: tipoSeleccionado === "M",
                format
            });
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") ||
                "comparativo-cierre";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    // const { mutate: downloadLibroDiarioExcelReport } = useMutation({
    //     mutationFn: () => {
    //         setLoader(true);
    //         const raw = rawPatrimonios.find(p => p.schema === patrimonioSeleccionado);
    //         const companyCode = parseInt(raw?.codigo ?? "0");
    //         const now = new Date();
    //         const month = String(now.getMonth() + 1).padStart(2, "0");
    //         const year = now.getFullYear();
    //         const lastDay = new Date(year, now.getMonth() + 1, 0).getDate();
    //         const periodo = `${String(lastDay).padStart(2, "0")}/${month}/${year}`;
    //         return getReportLibroDiarioNumeroDocumentoExportUrl({ companyCode, periodo });
    //     },
    //     onSuccess: () => {
    //         toast.success("Se ha descargado el reporte satisfactoriamente.");
    //     },
    //     onError: (error: Error) => {
    //         toast.error(error.message);
    //     },
    //     onSettled: () => {
    //         setLoader(false);
    //     }
    // });

        const { mutate: downloadLibroDiarioReport } = useMutation({
        mutationFn: (format: PlanCuentasReportFormat) => {
            setLoader(true);
            const raw = rawPatrimonios.find(p => p.schema === patrimonioSeleccionado);
            const companyCode = parseInt(raw?.codigo ?? "0");
            const now = new Date();
            const month = String(now.getMonth() + 1).padStart(2, "0");
            const year = now.getFullYear();
            const lastDay = new Date(year, now.getMonth() + 1, 0).getDate();
            const periodo = `${String(lastDay).padStart(2, "0")}/${month}/${year}`;

            if (format === "excel") {
                return getReportLibroDiarioNumeroDocumentoExportUrl({ companyCode, periodo });
            } else {
                return getReportLibroDiarioPdfUrl({ companyCode, periodo });
            }
        },
        onSuccess: () => {
            toast.success("Se ha descargado el reporte satisfactoriamente.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        handleSubmit: handleSubmit(onSubmit),
        control,
        isValid,

        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,

        zonasList,
        isFetchingZonas,

        tipoCuenta,

        handleClean,

        formatoDescarga,
        descargarReporteModal,
        handleDescargarPdf,
        handleDescargarExcel,
        handleConfirmarDescarga,

        downloadTipoReport,
        downloadSaldosMensualesReport,
        downloadSaldoCeroReport,
        downloadResumenCuentaMayorReport,
        downloadPlanCuentasReport,
        downloadEstructuraJerarquicaReport,
        downloadEstadoReport,
        downloadComparativoCierreReport,

        previewModal,
        previewContext,
        handleVistaPrevia,
        downloadLibroDiarioReport
    };
};