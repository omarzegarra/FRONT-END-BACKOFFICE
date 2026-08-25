import { useForm } from "react-hook-form";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { accountingEntriesSchema, AccountingEntriesSchema } from "../../schema/accounting-close.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { FILTERS_ACCOUNTING_ENTRIES_DEFAULT } from "../../const";
import { useGetCompaniesListPatrimony } from "modules/asset-management/hooks/useGetCompaniesListPatrimony";
import { useAccountingCloseParams } from "../../store/useAccountingCloseParams";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toPeriod } from "modules/bookkeeping/modules/accounting-close/util/toPeriod";
import { getCurrentPeriod } from "@global/utils/getCurrentPeriod";
import { getAsientosContablesExportUrl } from "../../services/accounting-entries.service";
import { CuentasActivasResponse } from "modules/bookkeeping/modules/accounting-close/interface/accounting-close.interface";
import { getLastDayOfMonth } from "modules/bookkeeping/modules/accounting-close/util/getLastDayOfMonth";
import { executeReport } from "../../services/execute-report";
import { safeExecuteReport } from "../modal-preview-report-accounting/util/safeExecuteReport";
import { getCuentasActivasExcel } from "modules/bookkeeping/modules/accounting-close/services/accounting-close.service";

export const useFilterBoxAccountingEntries = () => {
	const { control, handleSubmit, formState: { isValid }, reset, getValues } = useForm<AccountingEntriesSchema>({
		resolver: yupResolver(accountingEntriesSchema),
		defaultValues: FILTERS_ACCOUNTING_ENTRIES_DEFAULT
	});

	const { selectRow, resetSelectRow } = useRowSelect();

	const setBodyRequest = useAccountingCloseParams((state) => state.setBodyRequest);
	const setUrlParams   = useAccountingCloseParams((s) => s.setUrlParams);

	const setLoader = useLoaderStore((state) => state.setLoader);

	const urlParams = useAccountingCloseParams((state) => state.urlParams);
	const bodyRequest = useAccountingCloseParams((state) => state.bodyRequest);

	const onSubmit = (data: AccountingEntriesSchema) => {
		setLoader(true);
		setBodyRequest(data);
		setUrlParams({ page: 1, size: 5 });
	};

	const handleClean = () => {
		reset();
		setUrlParams({ page: 1, size: 5 });
	};

	const handleExport = async () => {
  		setLoader(true);
		try {
			const { dateFrom, dateTo, company } = getValues();
			const start = toPeriod(String(dateFrom)) || getCurrentPeriod();
			const end = toPeriod(String(dateTo)) || getCurrentPeriod();
			const companyCode = Number(company) || 100;
			await getAsientosContablesExportUrl(
				{ companyCode },
				start,
				end
			);
		} catch (error) {
			console.error("Error al exportar Excel:", error);
		} finally {
			setLoader(false);
		}
	};

	const convertMonthYearToISO = (value: string): string => {
		// value viene como MM/yyyy
		const [month, year] = value.split("/").map(Number);

		if (!month || !year) {
			throw new Error("Fecha inválida: " + value);
		}

		// Obtener último día del mes
		const lastDay = new Date(year, month, 0).getDate(); // 0 = último día del mes anterior

		// Formato ISO yyyy-mm-dd
		return `${lastDay}/${String(month).padStart(2, "0")}/${year}`;
	};

	const handleReportsProcess = async (row: CuentasActivasResponse) => {
		setLoader(true);

		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.dateTo || ""));
			const [ano, mes, dia] = fechaProceso.split("-").map(Number);

			const periodo_ddMMyyyy = convertMonthYearToISO(bodyRequest.dateTo);

			const baseParams = {
				companyCode: row.codEmp,
				periodo: fechaProceso
			};

			const baseParams_v2 = {
				companyCode: row.codEmp,
				periodo: periodo_ddMMyyyy
			};

			const baseParams_v3 = {
				cia: row.codEmp,
				ano: ano,
				mes: mes,
				diaDesde: 1,
				diaHasta: dia
			}

			// Lista de tareas secuenciales
			const tareas = [
			
				safeExecuteReport("Ajuste Tipo Cambio", () =>
					executeReport("ajusteTipoCambio", baseParams_v2)
				),

				safeExecuteReport("Report Libro Diario", () =>
					executeReport("reportLibroDiario", baseParams_v3)
				),

				safeExecuteReport("Libro Diario", () =>
					executeReport("libroDiario", baseParams_v2)
				),

				safeExecuteReport("Balance Comprobacion 10 Digitos", () =>
					executeReport("balanceComprobacion10Digitos", baseParams)
				),
				
				safeExecuteReport("Balance a 10 Digitos", () =>
					executeReport("balanceA10Digitos", baseParams)
				),

				safeExecuteReport("Balance Comprobacion 2 Digitos", () =>
					executeReport("balanceComprobacion2Digitos", baseParams_v2)
				),

				safeExecuteReport("Saldo Ctas 2 Digitos", () =>
					executeReport("saldoCtas2Digitos", baseParams_v2)
				),

				safeExecuteReport("Saldo Ctas 10 Digitos", () =>
					executeReport("saldoCtas10Digitos", baseParams_v2)
				),

				safeExecuteReport("Libro Diario", () =>
					executeReport("libroDiario", baseParams)
				),
				
				safeExecuteReport("Indice Libro Mayor", () =>
					executeReport("indiceLibroMayor", baseParams_v2)
				),

				safeExecuteReport("Libro Mayor", () =>
					executeReport("libroMayor", baseParams_v2)
				),
				
				safeExecuteReport("Libro Caja y Banco", () =>
					executeReport("libroCajaYBanco", baseParams_v2)
				),
			];

			// Ejecutar 1 x 1 sin frenar el proceso
			const resultados = [];
			for (const tarea of tareas) resultados.push(await tarea);

			// Detectar fallas
			const fallas = resultados.filter(r => !r.success);

			if (fallas.length > 0) {
				return {
					success: false,
					message: `Se generaron errores en ${fallas.length} reportes.`,
					fallas
				};
			}

			return { success: true, message: "Todos los reportes generados correctamente." };

		} catch (err) {
			return { success: false, message: "Error inesperado", error: err };
		} finally {
			setLoader(false);
		}
	};


	const parseFilenameFromContentDisposition = (cd?: string): string | undefined => {
		if (!cd) return undefined;
		let m = /filename\*\s*=\s*(?:UTF-8''|)([^;]+)/i.exec(cd);
		if (m?.[1]) {
			const raw = m[1].trim().replace(/^"+|"+$/g, "");
			try { return decodeURIComponent(raw); } catch { return raw; }
		}
		m = /filename\s*=\s*"?([^";]+)"?/i.exec(cd);
		return m?.[1]?.trim();
	};

	const periodApi   = toPeriod(String(bodyRequest?.dateFrom));
	const [mes, anio] = (periodApi ?? getCurrentPeriod()).split("-");

	const handleConsolidadoExport = async () => {
		setLoader(true);
		try {
			await getCuentasActivasExcel(
				Number(anio),
				Number(mes),
			);
		} catch (error) {
			console.error("Error al exportar Excel:", error);
		} finally {
			setLoader(false);
		}
	}

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		selectRow,
		handleClean,
		handleConsolidadoExport,
		handleExport,
		handleReportsProcess
	};
};
