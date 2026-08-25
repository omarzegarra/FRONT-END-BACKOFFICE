import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { UnidentifiedBankDeposit } from "../interfaces/response/unidentified-bank-deposit.interface";
import { listUnidentifiedBankDeposits } from "../services/payment-application.service";

const DEFAULT_CODEMP = 22;

interface PaymentApplicationFiltersForm {
	fechaInicio: string;
	fechaFin: string;
	numeroOperacion: string;
	banco: string;
	moneda: string;
	cuenta: string;
	cliente: string;
	estado: string;
}

const getCurrentDate = () => dayjs().format('YYYY-MM-DD');

const FILTERS_DEFAULT: PaymentApplicationFiltersForm = {
	fechaInicio: getCurrentDate(),
	fechaFin: getCurrentDate(),
	numeroOperacion: '',
	banco: '',
	moneda: '',
	cuenta: '',
	cliente: '',
	estado: '',
};

const parseDate = (value: string) => {
	if (!value?.trim()) {
		return null;
	}

	const parsed = dayjs(value);
	return parsed.isValid() ? parsed : null;
};

const formatStartDate = (value: string) => {
	const parsed = parseDate(value);
	return parsed?.format('YYYY-MM-DD') ?? null;
};

const formatEndDate = (value: string) => {
	const parsed = parseDate(value);
	return parsed?.format('YYYY-MM-DD') ?? null;
};

const toNullableNumber = (value: string) => {
	if (!value?.trim()) {
		return null;
	}

	const parsed = Number(value);
	return Number.isNaN(parsed) ? null : parsed;
};

export const usePaymentApplication = () => {
	const router = useRouter();
	const { control, handleSubmit, reset } = useForm<PaymentApplicationFiltersForm>({
		defaultValues: FILTERS_DEFAULT,
		mode: 'onChange',
	});

	const [filters, setFilters] = useState<PaymentApplicationFiltersForm>(FILTERS_DEFAULT);
	const [pagination, setPagination] = useState({ page: 1, size: 10 });
	const [detailDeposit, setDetailDeposit] = useState<UnidentifiedBankDeposit | null>(null);

	const requestParams = useMemo(() => {
		const fechaInicio = formatStartDate(filters.fechaInicio);
		const fechaFin = formatEndDate(filters.fechaFin);

		if (!fechaInicio || !fechaFin) {
			return null;
		}

		return {
			codEmp: DEFAULT_CODEMP,
			fechaInicio,
			fechaFin,
			numeroOperacion: filters.numeroOperacion.trim(),
			banco: toNullableNumber(filters.banco),
			moneda: toNullableNumber(filters.moneda),
			cuenta: filters.cuenta.trim(),
			cliente: filters.cliente.trim(),
			estado: filters.estado.trim(),
			page: Math.max(pagination.page - 1, 0),
			size: pagination.size,
		};
	}, [filters, pagination.page, pagination.size]);

	const { data, isLoading, isFetching, isError, error } = useQuery({
		queryKey: ['payment-application', requestParams],
		queryFn: async () => listUnidentifiedBankDeposits(requestParams!),
		enabled: !!requestParams,
		staleTime: 1000 * 30,
		placeholderData: (previousData) => previousData,
	});

	useEffect(() => {
		if (!isError) {
			return;
		}

		const message =
			error instanceof Error
				? error.message
				: 'No fue posible obtener los depósitos bancarios no identificados.';
		toast.error(message);
	}, [error, isError]);

	const submitFilters = handleSubmit((values) => {
		const fechaInicio = formatStartDate(values.fechaInicio);
		const fechaFin = formatEndDate(values.fechaFin);

		if (!fechaInicio || !fechaFin) {
			toast.error('Selecciona un período válido para iniciar la búsqueda.');
			return;
		}

		if (dayjs(fechaInicio).isAfter(dayjs(fechaFin))) {
			toast.error('El período inicial no puede ser mayor al período final.');
			return;
		}

		setFilters(values);
		setPagination((previous) => ({ ...previous, page: 1 }));
	});

	const handleClean = () => {
		const defaults = {
			...FILTERS_DEFAULT,
			fechaInicio: getCurrentDate(),
			fechaFin: getCurrentDate(),
		};
		reset(defaults);
		setFilters(defaults);
		setPagination({ page: 1, size: 10 });
	};

	const setUrlParams = (params: Partial<typeof pagination>) => {
		setPagination((previous) => ({
			...previous,
			...params,
		}));
	};

	const openDetailModal = (deposit: UnidentifiedBankDeposit) => {
		setDetailDeposit(deposit);
	};

	const closeDetailModal = () => {
		setDetailDeposit(null);
	};

	const openManageOperation = (deposit: UnidentifiedBankDeposit) => {
		const shouldUseCreditBalanceFlow =
			deposit.estadoProceso !== 'Desaplicado' &&
			(deposit.saldoDisponibleOperacion ?? 0) > 0 &&
			!!deposit.idVueltoActivo;

		if (shouldUseCreditBalanceFlow) {
			const params = new URLSearchParams({
				source: 'credit-balance',
				idVuelto: String(deposit.idVueltoActivo),
				numeroOperacion: deposit.numeroOperacion,
				importe: String(deposit.saldoDisponibleOperacion ?? 0),
				moneda: deposit.moneda,
				cuenta: deposit.cuenta,
				banco: deposit.nombreBanco || String(deposit.codigoBanco),
				fechaDeposito: deposit.fechaDeposito,
				codigoBanco: String(deposit.codigoBanco),
				codigoMoneda: String(deposit.codigoMoneda),
			});
			router.push(
				`/intranet/facturacion/cxc-st/gestion-pagos/aplicacion-pagos/aplicar/${deposit.idVueltoActivo}?${params.toString()}`
			);
			return;
		}

		const params = new URLSearchParams({
			operationId: String(deposit.idRegistro),
			numeroOperacion: deposit.numeroOperacion,
			importe: String(deposit.importeDepositado),
			moneda: deposit.moneda,
			cuenta: deposit.cuenta,
			banco: deposit.nombreBanco || String(deposit.codigoBanco),
			fechaDeposito: deposit.fechaDeposito,
			codigoBanco: String(deposit.codigoBanco),
			codigoMoneda: String(deposit.codigoMoneda),
		});
		router.push(
			`/intranet/facturacion/cxc-st/gestion-pagos/aplicacion-pagos/aplicar/${deposit.idRegistro}?${params.toString()}`
		);
	};

	return {
		control,
		submitFilters,
		handleClean,
		dataTable: data?.content ?? [],
		totalItems: data?.totalElements ?? 0,
		totalPages: data?.totalPages ?? 0,
		page: pagination.page,
		size: pagination.size,
		setUrlParams,
		isFetchingDataTable: isFetching || isLoading,
		detailDeposit,
		openDetailModal,
		closeDetailModal,
		openManageOperation,
	};
};