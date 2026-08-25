import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useAccountingCloseParams } from "../../store/useAccountingCloseParams";
import { getCurrentPeriod } from "@global/utils/getCurrentPeriod";
import { toPeriod } from "../../util/toPeriod";
import { toCalc } from "../../util/toCalc";
import { downloadChargeAllocationPdf, downloadExchangeDifferenceAdjustmentPdf, getClosureStatus, getCuentasActivas, processChargeAllocation, processExchangeAdjustment, sendClosure } from "../../services/accounting-close.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getAsientosContablesExportUrl, getBalanceComprobacionExportUrl, getBalanceReportCierreContableExportUrl, getIngresosGastosExportUrl, getReportCierreContableExportUrl, getReporteBalanceEEFFExportUrl } from "modules/bookkeeping/modules/accounting-entries/services/accounting-entries.service";
import { getCustomPeriod } from "@global/utils/getCustomPeriod";
import { ChargeAllocationRequest, ChargeAllocationResponse, ChargeDetailedEntry, CuentasActivasResponse, ExchangeAdjustmentJobResponse, ExchangeAdjustmentRequest } from "../../interface/accounting-close.interface";
import { getLastDayOfMonth } from "../../util/getLastDayOfMonth";
import { toast } from "react-toastify";
import { ClosureRequest } from "../../interface/closure-request.interface";
import { useModal } from "@global/hooks/useModal";
import { processChargeAllocationReversal, processExchangeAdjustmentReversal } from "modules/bookkeeping/modules/accounting-entries/services/extorno.service";
import { IChargeAllocationReversalResponse, IExchangeDifferenceReversalResponse } from "modules/bookkeeping/modules/accounting-entries/interface/accounting-entries.interface";

export const useAccountingCloseTable = () => {
	type StatusType = "INIT" | "OK" | "DISABLED" | "WARNING";
	const { handleSelectRow, selectRow, resetSelectRow } = useRowSelect();

	const [totalElements, setTotalElements] = useState(0); 
	const [totalPages, setTotalPages] = useState(0);
	const setLoader = useLoaderStore((state) => state.setLoader);

	const setUrlParams = useAccountingCloseParams((state) => state.setUrlParams);
	const urlParams = useAccountingCloseParams((state) => state.urlParams);
	const bodyRequest = useAccountingCloseParams((state) => state.bodyRequest);

	const modalMethods = useModal();
	const modalExtornoMethods = useModal();
	const modalExtornoChargeAllocationMethods = useModal();
	const modalAdjustmentResultMethods = useModal();
	const modalChargeAllocationResultMethods = useModal();
	const modalReverseResultMethods = useModal();
	const modalReverseChargeResultMethods = useModal();

	const { page = 0, size = 10 } = urlParams;
	const queryClient = useQueryClient();
	const refreshTable = () => {
		queryClient.invalidateQueries({
			queryKey: ["get-cuentas-activas"]
		});
	};

  	const periodApi   = toPeriod(String(bodyRequest?.date));
	const periodApiNew   = String(bodyRequest?.date);
	const companyCode = 100;
	const [mes, anio] = (periodApi ?? getCurrentPeriod()).split("-");

	const [estadoConciliacion, setEstadoConciliacion] = useState<StatusType>("INIT");
	const [estadoAjusteTipoCambio, setEstadoAjusteTipoCambio] = useState<StatusType>("DISABLED");
	const [estadoCargasInputables, setEstadoCargasInputables] = useState<StatusType>("DISABLED");
	const [estadoAsientosContables, setEstadoAsientosContables] = useState<StatusType>("DISABLED");

	const [exchangeAdjustmentResult, setExchangeAdjustmentResult] = useState<ExchangeAdjustmentJobResponse["summary"] | null>(null);
	const [chargeAllocationResult, setChargeAllocationResult] = useState<ChargeDetailedEntry | ChargeAllocationResponse | null>(null);
	const [exchangeReversalResult, setExchangeReversalResult] = useState<IExchangeDifferenceReversalResponse | null>(null);
	const [chargeReversalResult, setChargeReversalResult] = useState<IChargeAllocationReversalResponse | null>(null);

	const { data: dataResponse, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ["get-cuentas-activas", { anio, mes, companyCode, page, size }],
		queryFn: async () => {
			setLoader(true);
			const raw = await getCuentasActivas( 
				Number(anio),
				Number(mes),
				860,
				page,
				size,
				"PERIODO"
			);

			const { items, pagination } = raw.data;

			setTotalElements(pagination.totalItems);
			setTotalPages(pagination.totalPages);
			setLoader(false);

			return items;
		},
		enabled: !!anio && !!mes && !!companyCode,
		initialData: [],
	});

	const dataTable = dataResponse ?? [];

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 200,
	});

	const handleSelectAll = () => {
		const seleccionables = dataTable; 
		if (selectRow.length === seleccionables.length) {
		resetSelectRow();
		} else {
		resetSelectRow();
		seleccionables.forEach((row) => handleSelectRow(row));
		}
	};

	const handleBalanceComprobacionDownloadReport = async (row: any) => {
		console.log("handleBalanceComprobacionDownloadReport");
		setLoader(true);
		try {
			setLoader(true);
			const baseParams_v2 = {
				companyCode: row.codEmp,
				periodo: getLastDayOfMonthNow(
					bodyRequest.date
					// bodyRequest.date
				),
			};
			console.log("baseParams_v2:", baseParams_v2);
			getBalanceReportCierreContableExportUrl(baseParams_v2);
		} catch (error) {
			console.error("Error al exportar Excel:", error);
		} finally {
			setLoader(false);
		}
	}

	const convertMonthYearToISOAndSumMes = (value: string): string => {
		// value viene como MM/yyyy
		console.log("VALUEDATE:", value);
		const [month, year] = value.split("/").map(Number);

		if (!month || !year) {
			throw new Error("Fecha inválida: " + value);
		}

		const lastDay = new Date(year, month + 1, 0);

		// Formato ISO yyyy-mm-dd
		return `${String(lastDay.getDate()).padStart(2, "0")}/${String(lastDay.getMonth() + 1).padStart(2, "0")}/${lastDay.getFullYear()}`;
	};

	const convertMonthYearToISO = (value: string): string => {
		// value viene como MM/yyyy
		console.log("VALUEDATE:", value);
		const [month, year] = value.split("/").map(Number);

		if (!month || !year) {
			throw new Error("Fecha inválida: " + value);
		}

		const lastDay = new Date(year, month, 0).getDate();

		// Formato ISO yyyy-mm-dd
		return `${lastDay}/${String(month).padStart(2, "0")}/${year}`;
	};

	function getLastDayOfMonthNow(monthYear: string): string {
		// Espera formato MM/YYYY
		const [month, year] = monthYear.split('/').map(Number);

		// Último día del mes indicado: día 0 del mes siguiente
		const lastDay = new Date(year, month, 0);

		const dd = String(lastDay.getDate()).padStart(2, '0');
		const mm = String(lastDay.getMonth() + 1).padStart(2, '0');
		const yyyy = lastDay.getFullYear();

		return `${dd}/${mm}/${yyyy}`;
	}

	const handleAccountingClosure = async (companyCode: number, libreria: string) => {
  		setLoader(true);

		try {
			
			const patrimonies = [{ codEmp: companyCode, libreria: libreria }];

			await cierreContable({
				patrimonies,
				closurePeriod: toPeriod(String(bodyRequest.date ?? getCurrentPeriod())),
				userCode: Number(bodyRequest.company),
				companyCode: Number(bodyRequest.company),
			});

			const baseParams_v2 = {
				companyCode: companyCode,
				periodo: convertMonthYearToISOAndSumMes(bodyRequest.date),
			};

			resetSelectRow();
			getReportCierreContableExportUrl(baseParams_v2);
			refreshTable();
		 } finally {
			setLoader(false);
		}
	};

	const { mutateAsync: cierreContable } = useMutation({
		mutationFn: (body: ClosureRequest) => {
			setLoader(true);
			return sendClosure(body);
		},
		onSuccess: (data) => {

			const procesos = (data as any).data;

			if (!Array.isArray(procesos) || procesos.length === 0) {
				toast.error("No se recibieron procesos de cierre.");
				return;
			}

			procesos.forEach(proc => {

				const processId = proc.processId;
				if (!processId) return;

				const interval = setInterval(async () => {
					try {
						const statusRes = await getClosureStatus(processId);
						const st = statusRes.data.status;

						if (["SUCCESS", "FAILED", "PARTIAL_SUCCESS"].includes(st)) {

							clearInterval(interval);

							if (st === "SUCCESS") {
								toast.success(`Empresa ${proc.message} → COMPLETADO`);
							} 
							else if (st === "PARTIAL_SUCCESS") {
								toast.warning(`Empresa ${proc.message} → PARCIAL`);
							} 
							else {
								toast.error(`Empresa ${proc.message} → ERROR`);
							}

							queryClient.invalidateQueries({
								queryKey: ["get-accounting-close-list", { urlParams, bodyRequest }],
							});

						}
					} catch (err: any) {
						console.error("Error consultando estado de cierre:", err);
						clearInterval(interval);
					}
				}, 2000);

			});

		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const handleReporteBalanceEEFFDownloadReport = async (companyCode: number, message: string) => {
		setLoader(true);
		try {
			const periodo = periodApiNew || getCustomPeriod();
			await getReporteBalanceEEFFExportUrl(
				{ companyCode, periodo },
			);
			toast.success(message);
		} catch (error) {
			console.error("Error al exportar Excel:", error);
			toast.error(error);
		} finally {
			setLoader(false);
		}
	}

	const handleIngresosGastosDownloadReport = async (companyCode: number, message: string) => {
		setLoader(true);
		try {
			const periodoInit = periodApi || getCurrentPeriod();
			const periodoEnd = periodApi || getCurrentPeriod();
			await getIngresosGastosExportUrl(
				{ companyCode },
				periodoInit,
				periodoEnd,
			);
			toast.success(message);
		} catch (error) {
			console.error("Error al exportar Excel:", error);
			toast.error(error);
		} finally {
			setLoader(false);
		}	
	}

	const handleAsientosContablesDownloadReport = async (companyCode: number) => {
		setLoader(true);
		try {
			const periodStart = periodApi || getCurrentPeriod();
			const periodEnd = periodApi || getCurrentPeriod();
			await getAsientosContablesExportUrl(
				{ companyCode },
				periodStart,
				periodEnd
			);
			refreshTable();
		} catch (error) {
			console.error("Error al exportar Excel:", error);
		}
		 finally {
			setLoader(false);
		}
	}

	const handleExchangeAdjustmentProcess = async (
		rows: CuentasActivasResponse[],
		exchangeRate: { purchase: number; sale: number }
	) => {
		setLoader(true);

		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month, day] = fechaProceso.split("-").map(Number);

			const companyCodes = rows.map(r => r.codEmp);

			const body: ExchangeAdjustmentRequest = {
				companyCodes,
				companyCode: companyCodes.length === 1 ? companyCodes[0] : undefined,
				year,
				month,
				day,

				manualExchangeRate: true,
				purchaseExchangeRate: exchangeRate.purchase,
				saleExchangeRate: exchangeRate.sale,
				currencyType: 2,

				saveEntries: true,
				massiveProcess: companyCodes.length > 1,
			};

			const response = await processExchangeAdjustment(body);

			if (response.status) {
			throw new Error(response.message);
			}

			setExchangeAdjustmentResult(response.data.summary);
    		modalAdjustmentResultMethods.openModal();

			refreshTable();

			return {
			success: true,
			data: response.data,
			};

		} catch (error) {
			console.error("Error en ajuste tipo de cambio:", error);
			return {
			success: false,
			error: "Error inesperado en el ajuste de tipo de cambio",
			};
		} finally {
			setLoader(false);
		}
	};


	const handleChargeAllocationProcess = async (rows: CuentasActivasResponse[]) => {
		setLoader(true);
		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month] = fechaProceso.split("-").map(Number);

			const companyCodes = rows.map(r => r.codEmp);

			const body: ChargeAllocationRequest = {
				ano: year,
				mes: month,
				usuario: "860",
				procesoMasivo: companyCodes.length > 1,
				codEmp: companyCodes[0].toString(),
				codEmpresas: companyCodes.map(code => code.toString()),
			};

			const response = await processChargeAllocation(body);
			console.log("response charge allocation:", response);

			if (response.status) {
				throw new Error(response.message);
			}

			setChargeAllocationResult(response.data);
    		modalChargeAllocationResultMethods.openModal();

			refreshTable();

			return {
			success: true,
			data: response.data,
			};

		} catch (error) {
			console.error("Error en ajuste tipo de cambio: ", error);
			return { success: false, error: "Error inesperado en el ajuste" };
		} finally {
			setLoader(false);
		}
	}

	const { mutateAsync: reverseExchangeAdjustment } = useMutation({
		mutationFn: ({
			companyCode,
			body,
		}: {
			companyCode: number;
			body: {
				year: number;
				month: number;
				day: number;
				confirmReversal: boolean;
				period: string;
			};
		}) => {
			setLoader(true);
			return processExchangeAdjustmentReversal(
				{ companyCode },
				body
			);
		},
		onSuccess: (response) => {
			toast.success("Extorno de ajuste por tipo de cambio ejecutado");
			setExchangeReversalResult(response.data);
    		modalReverseResultMethods.openModal();
			refreshTable();
		},
		onError: (error: any) => {
			toast.error(error?.message ?? "Error al realizar el extorno");
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const handleExchangeAdjustmentReversal = async (
		row: CuentasActivasResponse
	) => {
		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month, day] = fechaProceso.split("-").map(Number);

			const body = {
			year,
			month,
			day,
			confirmReversal: true,
			period: `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${year}`,
			};

			await reverseExchangeAdjustment({
				companyCode: row.codEmp,
				body,
			});

			modalExtornoMethods.closeModal();

		} catch (error) {
			console.error("Error en extorno de ajuste:", error);
		}
	};


	const { mutateAsync: reverseChargeAllocation } = useMutation({
		mutationFn: ({
			companyCode,
			body,
		}: {
			companyCode: number;
			body: {
			year: number;
			month: number;
			day: number;
			confirmReversal: boolean;
			period: string;
			};
		}) => {
			setLoader(true);
			return processChargeAllocationReversal(
			{ companyCode },
			body
			);
		},
		onSuccess: (response) => {
			toast.success("Extorno de cargas inputables ejecutado");
			setChargeReversalResult(response.data);
    		modalReverseChargeResultMethods.openModal();
			refreshTable();
		},
		onError: (error: any) => {
			toast.error(error?.message ?? "Error al realizar el extorno");
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const handleChargeAllocationReversal = async (
		row: CuentasActivasResponse
	) => {
		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month, day] = fechaProceso.split("-").map(Number);

			const body = {
				year,
				month,
				day,
				confirmReversal: true,
				period: `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${year}`,
			};

			await reverseChargeAllocation({
				companyCode: row.codEmp,
				body,
			});

			modalExtornoChargeAllocationMethods.closeModal();

		} catch (error) {
			console.error("Error en extorno de cargas inputables:", error);
		}
	};

	const handleDownloadChargeAllocationPdf = async (row: CuentasActivasResponse) => {
		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month] = fechaProceso.split("-").map(Number);

			await downloadChargeAllocationPdf({
				codEmpresa: row.codEmp.toString(),
				ano: year,
				mes: month,
				usuario: "USERWEB",
				formato: "PDF",
			});
		} catch (error) {
			console.error("Error en extorno de cargas inputables:", error);
		}
	};

	const handleDownloadExchangeDifferenceAdjustmentPdf = async (row: CuentasActivasResponse) => {
		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month, day] = fechaProceso.split("-").map(Number);

			await downloadExchangeDifferenceAdjustmentPdf({
				companyCode: row.codEmp.toString(),
				year: year,
				month: month,
				day: day.toString(),
			});
		} catch (error) {
			console.error("Error en extorno de cargas inputables:", error);
		}
	};


	return {
		parentRef,
		virtualizer,
		dataTable, 
		selectRow,
		handleSelectRow,
		handleSelectAll,
		resetSelectRow,
		isFetchingDataTable,
		totalElements,
		totalPages,
		...urlParams,
		setUrlParams,
		handleBalanceComprobacionDownloadReport,
		handleReporteBalanceEEFFDownloadReport,
		handleIngresosGastosDownloadReport,
		handleAsientosContablesDownloadReport,
		handleExchangeAdjustmentReversal,
		handleExchangeAdjustmentProcess,
		handleChargeAllocationProcess,
		handleAccountingClosure,
		handleChargeAllocationReversal,
		estadoConciliacion,
		estadoAjusteTipoCambio,
		estadoCargasInputables,
		estadoAsientosContables,
		modalMethods,
		modalExtornoMethods,
		modalExtornoChargeAllocationMethods,
		modalAdjustmentResultMethods,
  		modalChargeAllocationResultMethods,
		modalReverseResultMethods,

		setExchangeAdjustmentResult,
		exchangeAdjustmentResult,
		setChargeAllocationResult,
		chargeAllocationResult,
		setExchangeReversalResult,
		exchangeReversalResult,
		modalReverseChargeResultMethods,
		setChargeReversalResult,
		chargeReversalResult,
		handleDownloadChargeAllocationPdf,
		handleDownloadExchangeDifferenceAdjustmentPdf
	};
};
