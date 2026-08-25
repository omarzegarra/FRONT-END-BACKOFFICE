import { useForm } from "react-hook-form";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useModal } from "@global/hooks/useModal";
import { accountingCloseSchema, AccountingCloseSchema } from "../../schema/accounting-close.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { FILTERS_ACCOUNTING_CLOSE_DEFAULT } from "../../const";
import { useGetCompaniesListPatrimony } from "modules/asset-management/hooks/useGetCompaniesListPatrimony";
import { useAccountingCloseParams } from "../../store/useAccountingCloseParams";
import { getCurrentPeriod } from "@global/utils/getCurrentPeriod";
import { useMutation } from "@tanstack/react-query";
import { ClosureRequest } from "../../interface/closure-request.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { getClosureStatus, processChargeAllocation, processChargeAllocationMassive, processExchangeAdjustment, processExchangeAdjustmentMassive, sendClosure } from "../../services/accounting-close.service";
import { useState } from "react";
import { queryClient } from "@global/providers";
import { toPeriod } from "../../util/toPeriod";
import { getLastDayOfMonth } from "../../util/getLastDayOfMonth";
import { ChargeAllocationResponse, CuentasActivasResponse, ExchangeAdjustmentJobResponse, ExchangeAdjustmentRequest } from "../../interface/accounting-close.interface";
import { ExchangeRateForm } from "@ui/Atoms/CustomModalInput/CustomModalInput";
import { InputableChargesResult } from "../../interface/inputable-charges-result.types";

export const useFilterBoxAccountingClose = () => {
	const { control, handleSubmit, formState: { isValid }, reset } = useForm<AccountingCloseSchema>({
		resolver: yupResolver(accountingCloseSchema),
		defaultValues: FILTERS_ACCOUNTING_CLOSE_DEFAULT
	});

	const { selectRow, resetSelectRow } = useRowSelect();

	const setBodyRequest = useAccountingCloseParams((state) => state.setBodyRequest);
	const setUrlParams   = useAccountingCloseParams((s) => s.setUrlParams);

	const setLoader = useLoaderStore((state) => state.setLoader);

	const urlParams = useAccountingCloseParams((state) => state.urlParams);
	const bodyRequest = useAccountingCloseParams((state) => state.bodyRequest);

	const [progressModalOpen, setProgressModalOpen] = useState(false);
	const [currentJobId, setCurrentJobId] = useState<string | null>(null);

	const [resultModalOpen, setResultModalOpen] = useState(false);
	const [chargesResult, setChargesResult] = useState<ChargeAllocationResponse | null>(null);

	const calcList = [
		{ label: 'Todos', value: 'T' },
		{ label: 'Cuadrado', value: 'C' },
		{ label: 'Descuadrado', value: 'N' },
	]
	
	const onSubmit = (data: AccountingCloseSchema) => {
		setLoader(true);
		setBodyRequest(data);
		setUrlParams({ page: 1, size: 5 });
	};

	const modalMethods = useModal();
	const modalExchangeMethods = useModal();

	const handleClean = () => {
		reset();
		setBodyRequest({ company: undefined, calculation: "T", date: getCurrentPeriod() });
    	setUrlParams({ page: 1, size: 5 });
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

	const [isSubmitting, setIsSubmitting] = useState(false);

	const confirmAccountingClosure = async () => {

		if (isSubmitting) return;
  		setIsSubmitting(true);

		try {
			console.log("Selected rows for accounting closure:", selectRow);
			const patrimonies = (selectRow as any[])
			.map(r => ({
				codEmp: Number(r.codEmp),
				libreria: String(r.libreria),
			}));

			await cierreContable({
				patrimonies,
				closurePeriod: toPeriod(String(bodyRequest.date ?? getCurrentPeriod())),
				userCode: Number(bodyRequest.company),
				companyCode: Number(bodyRequest.company),
			});

			resetSelectRow();
			queryClient.invalidateQueries({
				queryKey: ["get-cuentas-activas"]
			});
		 } finally {
			setIsSubmitting(false);
    		modalMethods.closeModal();
		}
	};

	const handleMassiveChargeAllocation = async () => {
		if (selectRow.length === 0) return;

		setLoader(true);

		try {
			const fechaProceso = String(bodyRequest?.date || "");
			const [mes, ano] = fechaProceso.split("/").map(Number);

			const empresas = (selectRow as CuentasActivasResponse[]).map(r => String(r.codEmp));

			const body = {
				ano,
				mes,
				usuario: "860",
				procesoMasivo: empresas.length > 1,
				codEmp: empresas[0].toString(),
				codEmpresas: empresas
			};

			const response = await processChargeAllocation(body);
			
			if (response.status) {
				throw new Error(response.message);
			}

			setChargesResult(response.data);
    		setResultModalOpen(true);

			if (response.data.procesoExitoso) {
				toast.success(`Completado: ${response.data.empresasExitosas}/${response.data.totalEmpresas} empresas exitosas`);
			} else {
				toast.warning(`Con errores: ${response.data.empresasFallidas} empresas fallidas`);
			}

			queryClient.invalidateQueries({
				queryKey: ["get-cuentas-activas"]
			});
			resetSelectRow();
		} catch (e: any) {
			console.error(e);
			toast.error("Error en cargas inputables masivas");
		} finally {
			setLoader(false);
		}
	};

	const handleMassiveExchangeAdjustment = async (
		form: ExchangeRateForm
	) => {
		if (selectRow.length === 0) return;

		modalExchangeMethods.closeModal();
		setLoader(true);

		try {
			const fechaProceso = getLastDayOfMonth(String(bodyRequest?.date || ""));
			const [year, month, day] = fechaProceso.split("-").map(Number);

			const companyCodes = (selectRow as CuentasActivasResponse[]).map(r => Number(r.codEmp));

			const body: ExchangeAdjustmentRequest = {
				companyCodes,
				companyCode: companyCodes.length === 1 ? companyCodes[0] : undefined,

				year,
				month,
				day,

				manualExchangeRate: true,
				purchaseExchangeRate: form.exchangeRateBuying,
				saleExchangeRate: form.exchangeRateSelling,
				currencyType: 2,

				saveEntries: true,
				massiveProcess: companyCodes.length > 1,
			};

			const response = await processExchangeAdjustment(body);

			if (response.status) {
				throw new Error(response.message);
			}

			// toast.success("Ajuste masivo de tipo de cambio completado");
			setCurrentJobId(response.data.jobId);
    		setProgressModalOpen(true);

			resetSelectRow();

			queryClient.invalidateQueries({
				queryKey: ["get-cuentas-activas"]
			});

		} catch (e) {
			console.error(e);
			toast.error("Error en el ajuste masivo de tipo de cambio");
		} finally {
			setLoader(false);
		}
	};

	const handleJobComplete = (data: ExchangeAdjustmentJobResponse) => {
		if (data.failedCompanies === 0) {
			toast.success(`Ajuste completado: ${data.completedCompanies} empresas procesadas`);
		} else {
			toast.warning(
			`Completado con errores: ${data.completedCompanies} exitosas, ${data.failedCompanies} fallidas`
			);
		}

		resetSelectRow();
		queryClient.invalidateQueries({ queryKey: ["get-cuentas-activas"] });
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		selectRow,
		modalMethods,
		modalExchangeMethods,
		handleClean,
		// companiesList,
		calcList,
		confirmAccountingClosure,
		handleMassiveExchangeAdjustment,
    	handleMassiveChargeAllocation,
		handleJobComplete,
		progressModalOpen,
		setProgressModalOpen,
		setCurrentJobId,
		currentJobId,
		resultModalOpen,
		setResultModalOpen,
		setChargesResult,
		chargesResult
	};
};
