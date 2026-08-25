'use client';

import dayjs from "dayjs";
import { PaymentMassProcessingFiltersForm } from "../interfaces/payment-mass-processing.interface";
import { MassPaymentOperation } from "../interfaces/response/mass-payment-operation.interface";
import { PaymentMassProcessingRow } from "../interfaces/payment-mass-processing-row.interface";
import { useEffect, useMemo, useRef, useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useForm, useWatch } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { exportMassPaymentOperationsReport } from "../services/payment-mass-processing-report.service";
import { deleteMassPaymentOperations } from "../services/payment-mass-processing-delete.service";
import { syncMassPaymentOperations } from "../services/payment-mass-processing-sync.service";
import { executeMassPaymentBulkUpload } from "../services/payment-mass-processing-bulk-upload.service";
import { listMassPaymentBancos, listMassPaymentCuentas } from "../services/payment-mass-processing-filter.service";
import { ListMassPaymentOperationsRequest } from "../interfaces/request/list-mass-payment-operations-request.interface";
import { listMassPaymentOperations } from "../services/payment-mass-processing-operation.service";
import { toast } from "react-toastify";
import { ExportMassPaymentOperationsReportRequest } from "../interfaces/request/export-mass-payment-operations-report-request.interface";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { ExecuteMassPaymentBulkUploadRequest } from "../interfaces/request/execute-mass-payment-bulk-upload-request.interface";
import { DeleteMassPaymentOperationsRequest } from "../interfaces/request/delete-mass-payment-operations-request.interface";
import { SyncMassPaymentOperationsRequest } from "../interfaces/request/sync-mass-payment-operations-request.interface";

const getCurrentDate = () => dayjs().format('YYYY-MM-DD');
const DEFAULT_CODEMP = 22;
const MAX_BULK_UPLOAD_FILES = 1;
const MAX_BULK_UPLOAD_FILE_SIZE = 10 * 1024 * 1024;

const FILTERS_DEFAULT: PaymentMassProcessingFiltersForm = {
	banco: '',
	cuentaBancaria: '',
	tipoCarga: '',
	fechaInicio: '',
	fechaFin: '',
	estado: '',
};

const parseDate = (value: string) => {
	if (!value?.trim()) {
		return null;
	}

	const parsed = dayjs(value);
	return parsed.isValid() ? parsed : null;
};

const toNullableNumber = (value: string) => {
	if (!value?.trim()) {
		return null;
	}

	const parsed = Number(value);
	return Number.isNaN(parsed) ? null : parsed;
};

const mapTipoCarga = (value: string) => {
	switch (value) {
		case 'excel':
			return 1;
		case 'prometeo':
			return 2;
		case 'pdf':
			return 3;
		default:
			return 0;
	}
};

const buildBaseRequest = (values: PaymentMassProcessingFiltersForm) => {
	const codEmp = DEFAULT_CODEMP;
	const fechaInicio = parseDate(values.fechaInicio)?.format('YYYY-MM-DD') ?? null;
	const fechaFin = parseDate(values.fechaFin)?.format('YYYY-MM-DD') ?? null;

	if (!codEmp || !fechaInicio || !fechaFin) {
		return null;
	}

	return {
		codEmp,
		fechaInicio,
		fechaFin,
		codigoBanco: values.banco.trim() || null,
		codigoCuenta: values.cuentaBancaria.trim() || null,
		tipoCarga: mapTipoCarga(values.tipoCarga),
		estado: values.estado.trim() || null,
	};
};

const formatDate = (value: string | null) => {
	if (!value) {
		return '';
	}

	const parsed = dayjs(value);
	return parsed.isValid() ? parsed.format('DD/MM/YYYY') : value;
};

const mapToGridRow = (row: MassPaymentOperation): PaymentMassProcessingRow => ({
	id: String(row.id),
	nro: String(row.id),
	numeroOperacion: row.numeroOperacion,
	referenciaAs400: row.referenciaAbono ?? row.referencia ?? '-',
	fecha: formatDate(row.fechaMovimiento),
	glosa: row.glosa?.trim() || '-',
	banco: row.nombreBanco?.trim() || '-',
	cuenta: row.numeroCuenta?.trim() || '-',
	codigoMoneda: row.codigoMoneda,
	monto: row.monto ?? 0,
	estado: row.estadoDescripcion === 'Procesado' ? 'Procesado' : 'Pendiente',
	seleccionable: row.seleccionable,
	puedeEliminar: row.puedeEliminar,
	puedeProcesar: row.puedeProcesar,
});

const isAlfinBank = (bankName: string) => bankName.toUpperCase().includes('ALFIN');

const mergeUniqueFiles = (currentFiles: File[], incomingFiles: File[]) => {
	const map = new Map<string, File>();

	[...currentFiles, ...incomingFiles].forEach((file) => {
		const key = `${file.name}-${file.size}-${file.lastModified}`;
		if (!map.has(key)) {
			map.set(key, file);
		}
	});

	return Array.from(map.values());
};

export const usePaymentMassProcessing = () => {
	const [selectedRows, setSelectedRows] = useState<string[]>([]);
	const [page, setPage] = useState(1);
	const [size, setSize] = useState(5);
	const [filters, setFilters] =
		useState<PaymentMassProcessingFiltersForm>(FILTERS_DEFAULT);
	const [bulkUploadFiles, setBulkUploadFiles] = useState<File[]>([]);
	const [usarPlantillaActual, setUsarPlantillaActual] = useState(false);
	const deleteModal = useModal();
	const syncModal = useModal();
	const uploadModal = useModal();
	const userReg = useAuthStore((state) => state.user);

	const form = useForm<PaymentMassProcessingFiltersForm>({
		defaultValues: FILTERS_DEFAULT,
	});

	const reportMutation = useMutation({
		mutationFn: exportMassPaymentOperationsReport,
	});
	const deleteMutation = useMutation({
		mutationFn: deleteMassPaymentOperations,
	});
	const syncMutation = useMutation({
		mutationFn: syncMassPaymentOperations,
	});
	const bulkUploadMutation = useMutation({
		mutationFn: executeMassPaymentBulkUpload,
	});
	const banco = useWatch({
		control: form.control,
		name: 'banco',
	});
	const cuentaBancaria = useWatch({
		control: form.control,
		name: 'cuentaBancaria',
	});

	const bancosQuery = useQuery({
		queryKey: ['mass-payment-bancos', DEFAULT_CODEMP],
		queryFn: () => listMassPaymentBancos(DEFAULT_CODEMP),

	});

	const cuentasQuery = useQuery({
		queryKey: ['mass-payment-cuentas', DEFAULT_CODEMP, banco],
		queryFn: () =>
			listMassPaymentCuentas(
				DEFAULT_CODEMP,
				banco ? Number(banco) : undefined
			),
		enabled: Boolean(banco),
	});

	const requestParams = useMemo<ListMassPaymentOperationsRequest | null>(() => {
		const baseRequest = buildBaseRequest(filters);
		if (!baseRequest) {
			return null;
		}

		return {
			...baseRequest,
			page: Math.max(page - 1, 0),
			size,
		};
	}, [filters, page, size]);

	const operationsQuery = useQuery({
		queryKey: ['mass-payment-operations', requestParams],
		queryFn: async () => listMassPaymentOperations(requestParams!),
		enabled: !!requestParams,
		staleTime: 1000 * 30,
		placeholderData: (previousData) => previousData,
	});

	useEffect(() => {
		form.setValue('cuentaBancaria', '');
	}, [banco, form]);

	useEffect(() => {
		const currentDate = getCurrentDate();
		const currentValues = form.getValues();
		if (currentValues.fechaInicio && currentValues.fechaFin) {
			return;
		}

		const defaults = {
			...FILTERS_DEFAULT,
			fechaInicio: currentDate,
			fechaFin: currentDate,
		};

		form.reset(defaults);
		setFilters(defaults);
	}, [form]);

	useEffect(() => {
		if (!operationsQuery.isError) {
			return;
		}

		const message =
			operationsQuery.error instanceof Error
				? operationsQuery.error.message
				: 'No fue posible obtener las operaciones de pago masivo.';

		toast.error(message);
	}, [operationsQuery.error, operationsQuery.isError]);

	const filtersPreview = useMemo(() => {
		const values = form.getValues();
		return {
			fechaInicio: values.fechaInicio
				? dayjs(values.fechaInicio).format('DD/MM/YYYY')
				: '-',
			fechaFin: values.fechaFin ? dayjs(values.fechaFin).format('DD/MM/YYYY') : '-',
		};
	}, [form]);

	const selectedBank = useMemo(
		() => (bancosQuery.data ?? []).find((item) => String(item.codigo) === banco),
		[bancosQuery.data, banco]
	);
	const selectedAccount = useMemo(
		() =>
			(cuentasQuery.data ?? []).find(
				(item) => String(item.codigo) === cuentaBancaria
			),
		[cuentasQuery.data, cuentaBancaria]
	);
	const selectedBankName = selectedBank?.nombre?.trim() || selectedBank?.descripcion?.trim() || '';
	const isUploadPdfOnly = !usarPlantillaActual && isAlfinBank(selectedBankName);
	const acceptedUploadFormatsLabel = usarPlantillaActual
		? 'xlsx, xls'
		: isUploadPdfOnly
			? 'pdf'
			: 'xlsx, xls, csv';
	const isUploadSelectionReady = Boolean(banco && cuentaBancaria);
	const uploadContextRef = useRef('');
	const uploadContextKey = `${DEFAULT_CODEMP}|${banco}|${cuentaBancaria}|${usarPlantillaActual}`;

	useEffect(() => {
		if (!uploadModal.open) {
			uploadContextRef.current = uploadContextKey;
			return;
		}

		if (
			uploadContextRef.current &&
			uploadContextRef.current !== uploadContextKey &&
			bulkUploadFiles.length > 0
		) {
			setBulkUploadFiles([]);
		}

		uploadContextRef.current = uploadContextKey;
	}, [bulkUploadFiles.length, uploadContextKey, uploadModal.open]);

	const handleSubmitFilters = form.handleSubmit((values) => {
		const fechaInicio = parseDate(values.fechaInicio);
		const fechaFin = parseDate(values.fechaFin);

		if (!fechaInicio || !fechaFin) {
			toast.error('Selecciona un rango de fechas válido para iniciar la búsqueda.');
			return;
		}

		if (fechaInicio.isAfter(fechaFin)) {
			toast.error('La fecha inicio no puede ser mayor que la fecha fin.');
			return;
		}

		setSelectedRows([]);
		setPage(1);
		setFilters(values);
	});

	const handleClean = () => {
		setSelectedRows([]);
		setPage(1);
		setSize(5);
		const defaults = {
			...FILTERS_DEFAULT,
		};
		form.reset(defaults);
		setFilters(defaults);
	};

	const handleGenerateReport = form.handleSubmit(async (values) => {
		const fechaInicio = parseDate(values.fechaInicio);
		const fechaFin = parseDate(values.fechaFin);

		if (!fechaInicio || !fechaFin) {
			toast.error('Selecciona un rango de fechas válido para exportar.');
			return;
		}

		if (fechaInicio.isAfter(fechaFin)) {
			toast.error('La fecha inicio no puede ser mayor que la fecha fin.');
			return;
		}

		const payload = buildBaseRequest(values) as ExportMassPaymentOperationsReportRequest | null;
		if (!payload) {
			toast.error('Completa los filtros obligatorios para exportar el reporte.');
			return;
		}

		try {
			const { blob, filename } = await reportMutation.mutateAsync(payload);
			await downloadFile(blob, filename);
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: 'No fue posible generar el reporte.';
			toast.error(message);
		}
	});

	const handleOpenUploadModal = () => {
		uploadModal.openModal();
	};

	const resetBulkUploadState = () => {
		setBulkUploadFiles([]);
		setUsarPlantillaActual(false);
	};

	const handleCloseUploadModal = () => {
		if (bulkUploadMutation.isPending) {
			return;
		}

		resetBulkUploadState();
		uploadModal.closeModal();
	};

	const handleToggleUsarPlantillaActual = (checked: boolean) => {
		setUsarPlantillaActual(checked);
	};

	const handleAppendBulkUploadFiles = (incomingFiles: File[]) => {
		const oversizedFile = incomingFiles.find(
			(file) => file.size > MAX_BULK_UPLOAD_FILE_SIZE
		);
		if (oversizedFile) {
			toast.error('Cada archivo debe pesar como maximo 10MB.');
			return;
		}

		const nextFiles = mergeUniqueFiles(bulkUploadFiles, incomingFiles);
		if (nextFiles.length > MAX_BULK_UPLOAD_FILES) {
			toast.error('Solo puedes cargar un archivo por carga.');
			setBulkUploadFiles(nextFiles.slice(0, MAX_BULK_UPLOAD_FILES));
			return;
		}

		setBulkUploadFiles(nextFiles);
	};

	const handleRemoveBulkUploadFile = (file: File) => {
		setBulkUploadFiles((current) => current.filter((item) => item !== file));
	};

	const handleUploadMassive = async () => {
		const codEmp = DEFAULT_CODEMP;

		const codigoBanco = toNullableNumber(form.getValues('banco') || banco || '');
		if (!codigoBanco) {
			toast.error('Selecciona un banco válido antes de cargar archivos.');
			return;
		}

		if (!selectedAccount) {
			toast.error('Selecciona una cuenta bancaria valida antes de cargar archivos.');
			return;
		}

		const codigoCuenta = selectedAccount.codigoOrigen ?? selectedAccount.codigo;
		if (!codigoCuenta) {
			toast.error('La cuenta bancaria seleccionada no tiene un codigo de origen válido.');
			return;
		}

		if (!bulkUploadFiles.length) {
			toast.error('Selecciona al menos un archivo para continuar.');
			return;
		}

		const payload: ExecuteMassPaymentBulkUploadRequest = {
			codEmp,
			codigoBanco,
			codigoCuenta,
			nombreBanco: selectedBankName || undefined,
			usarPlantillaActual,
			userReg,
			files: bulkUploadFiles,
		};

		try {
			const response = await bulkUploadMutation.mutateAsync(payload);
			const summary = response.mensaje?.trim() || `${response.filasValidas} filas registradas, ${response.filasError} con error y ${response.filasOmitidas} omitidas.`;

			if (response.filasError > 0 || response.archivosConError > 0) {
				toast.warn(summary);
			} else {
				toast.success(summary);
			}

			resetBulkUploadState();
			uploadModal.closeModal();
			await operationsQuery.refetch();
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: 'No fue posible completar la carga masiva.';
			toast.error(message);
		}
	};

	const handleOpenDeleteModal = () => {
		if (!selectedRows.length) {
			toast.error('Selecciona al menos una operación para eliminar.');
			return;
		}

		deleteModal.openModal();
	};

	const handleCloseDeleteModal = () => {
		if (deleteMutation.isPending) {
			return;
		}

		deleteModal.closeModal();
	};

	const handleOpenSyncModal = () => {
		if (!selectedRows.length) {
			toast.error('Selecciona al menos una operación para sincronizar.');
			return;
		}

		syncModal.openModal();
	};

	const handleCloseSyncModal = () => {
		if (syncMutation.isPending) {
			return;
		}

		syncModal.closeModal();
	};

	const handleDeleteOperations = async () => {
		if (!selectedRows.length) {
			toast.error('Selecciona al menos una operación para eliminar.');
			return;
		}

		const ids = selectedRows
			.map((id) => Number(id))
			.filter((id) => Number.isFinite(id) && id > 0);

		if (!ids.length) {
			toast.error('Selecciona al menos una operación valida para eliminar.');
			return;
		}

		const payload: DeleteMassPaymentOperationsRequest = {
			ids,
			userReg,
		};

		try {
			const response = await deleteMutation.mutateAsync(payload);
			toast.success(response.message || 'Operaciones eliminadas correctamente');
			setSelectedRows([]);
			deleteModal.closeModal();
			await operationsQuery.refetch();
		} catch (error) {
			const message =
				error instanceof Error ? error.message : 'No fue posible eliminar las operaciones.';
			toast.error(message);
		}
	};

	const handleSyncOperations = async () => {
		const codEmp = DEFAULT_CODEMP;

		if (!selectedRows.length) {
			toast.error('Selecciona al menos una operación para sincronizar.');
			return;
		}

		const ids = selectedRows
			.map((id) => Number(id))
			.filter((id) => Number.isFinite(id) && id > 0);

		if (!ids.length) {
			toast.error('Selecciona al menos una operación válida para sincronizar.');
			return;
		}

		const payload: SyncMassPaymentOperationsRequest = {
			codEmp,
			userReg,
			ids,
		};

		try {
			const response = await syncMutation.mutateAsync(payload);
			const summary = response.message?.trim()
				|| `${response.totalExitosos} operaciones sincronizadas, ${response.totalFallidos} con error y ${response.totalOmitidos} omitidas.`;

			if (response.totalFallidos > 0) {
				toast.warn(summary);
			} else {
				toast.success(summary);
			}

			setSelectedRows([]);
			syncModal.closeModal();
			await operationsQuery.refetch();
		} catch (error) {
			const message =
				error instanceof Error ? error.message : 'No fue posible sincronizar las operaciones.';
			toast.error(message);
		}
	};

	const setUrlParams = (params: { page?: number; size?: number }) => {
		if (params.page !== undefined) {
			setPage(params.page);
		}
		if (params.size !== undefined) {
			setSize(params.size);
			setPage(1);
		}
	};

	const dataTable = useMemo(
		() => {
			if (!requestParams) {
				return [];
			}

			return (operationsQuery.data?.content ?? []).map(mapToGridRow);
		},
		[requestParams, operationsQuery.data?.content]
	);

	const handleToggleRow = (row: PaymentMassProcessingRow, checked: boolean) => {
		if (!row.seleccionable) {
			return;
		}

		setSelectedRows((current) =>
			checked ? [...current, row.id] : current.filter((id) => id !== row.id)
		);
	};

	const handleToggleAll = (checked: boolean) => {
		if (!checked) {
			setSelectedRows([]);
			return;
		}

		setSelectedRows(
			dataTable.filter((row) => row.seleccionable).map((row) => row.id)
		);
	};

	return {
		...form,
		selectedRows,
		setSelectedRows,
		bancos: bancosQuery.data ?? [],
		cuentas: cuentasQuery.data ?? [],
		isLoadingBancos: bancosQuery.isLoading,
		isLoadingCuentas: cuentasQuery.isLoading,
		filtersPreview,
		handleSubmitFilters,
		handleClean,
		handleGenerateReport,
		handleOpenUploadModal,
		handleCloseUploadModal,
		handleUploadMassive,
		handleToggleUsarPlantillaActual,
		handleAppendBulkUploadFiles,
		handleRemoveBulkUploadFile,
		handleOpenDeleteModal,
		handleCloseDeleteModal,
		handleDeleteOperations,
		handleOpenSyncModal,
		handleCloseSyncModal,
		handleSyncOperations,
		page,
		size,
		totalItems: requestParams ? operationsQuery.data?.totalElements ?? 0 : 0,
		totalPages: requestParams ? operationsQuery.data?.totalPages ?? 0 : 0,
		dataTable,
		handleToggleRow,
		handleToggleAll,
		setUrlParams,
		isFetchingDataTable: operationsQuery.isFetching || operationsQuery.isLoading,
		isGeneratingReport: reportMutation.isPending,
		deleteModal,
		syncModal,
		uploadModal,
		bulkUploadFiles,
		usarPlantillaActual,
		acceptedUploadFormatsLabel,
		isUploadSelectionReady,
		isUploadPdfOnly,
		isDeletingOperations: deleteMutation.isPending,
		isSyncingOperations: syncMutation.isPending,
		isUploadingMassive: bulkUploadMutation.isPending,
	};
};