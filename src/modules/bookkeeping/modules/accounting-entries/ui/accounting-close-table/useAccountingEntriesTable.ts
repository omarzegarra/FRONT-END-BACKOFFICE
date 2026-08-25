import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useQuery } from "@tanstack/react-query";
import { getReportCierreContableExportUrl } from "../../services/accounting-entries.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useAccountingCloseParams } from "../../store/useAccountingCloseParams";
import { getCurrentPeriod } from "@global/utils/getCurrentPeriod";
import { toPeriod } from "modules/bookkeeping/modules/accounting-close/util/toPeriod";
import { useState } from "react";
import { getCuentasActivas } from "modules/bookkeeping/modules/accounting-close/services/accounting-close.service";
import { CuentasActivasResponse } from "modules/bookkeeping/modules/accounting-close/interface/accounting-close.interface";
import { getLastDayOfMonth } from "modules/bookkeeping/modules/accounting-close/util/getLastDayOfMonth";
import { useModal } from "@global/hooks/useModal";
import { AccountingContext } from "../modal-preview-report-accounting/types/accounting";

export const useAccountingEntriesTable = () => {
	const { handleSelectRow, selectRow, resetSelectRow } = useRowSelect();

	const modalDetails = useModal();

	const [totalElements, setTotalElements] = useState(0); 
	const [totalPages, setTotalPages] = useState(0);
	const setLoader = useLoaderStore((state) => state.setLoader);

	const setUrlParams = useAccountingCloseParams((state) => state.setUrlParams);
	const urlParams = useAccountingCloseParams((state) => state.urlParams);
	const bodyRequest = useAccountingCloseParams((state) => state.bodyRequest);
	const { page = 0, size = 10 } = urlParams;
	const companyCode = 22;
	const periodApi   = toPeriod(String(bodyRequest?.dateFrom));
	const [mes, anio] = (periodApi ?? getCurrentPeriod()).split("-");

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
					"RESUMEN"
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
		// overscan: 5,
	});

	const formatToMonthYear = (fechaISO: string): string => {
			const [year, month] = fechaISO.split("-"); 
			return `${month}/${year}`;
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
				const periodo_ddMMyyyy = convertMonthYearToISO(bodyRequest.dateTo);

				const baseParams_v2 = {
					companyCode: row.codEmp,
					periodo: periodo_ddMMyyyy
				};

				getReportCierreContableExportUrl(baseParams_v2);

				const resultados = [];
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

		const handleOpenModalDetails = () => {
			modalDetails.openModal();
		};

		const handleCloseModalDetails = () => {
			modalDetails.closeModal();
		};

		const [currentContext, setCurrentContext] = useState<AccountingContext | null>(null);

	return {
		parentRef,
		virtualizer,
		dataTable,
		selectRow,
		handleSelectRow,
		resetSelectRow,
		isFetchingDataTable,
		totalElements,
		totalPages,
		...urlParams,
		setUrlParams,
		handleReportsProcess,
		modalDetails: {
			...modalDetails,
			openModal: handleOpenModalDetails,
			closeModal: handleCloseModalDetails,
		},
		currentContext,
		setCurrentContext,
		bodyRequest
	};
};
