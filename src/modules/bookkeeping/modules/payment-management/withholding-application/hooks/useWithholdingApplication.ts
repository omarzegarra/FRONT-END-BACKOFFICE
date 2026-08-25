'use client';

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { WithholdingApplied } from "../interfaces/response/withholding-applied.interface";
import { WithholdingDocument } from "../interfaces/response/withholding-document.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect, useMemo, useState } from "react";
import { WithholdingClient } from "../interfaces/response/withholding-client.interface";
import { useDebounce } from "use-debounce";
import { applyWithholding, disapplyWithholding, getWithholdingApplied, getWithholdingDocuments, searchWithholdingClients } from "../services/withholding-application.service";
import { toast } from "react-toastify";

const DEFAULT_CODEMP = 66;
const DEFAULT_PAGE_SIZE = 10;
const MIN_CLIENT_SEARCH = 2;

type RetencionMode = 'pendientes' | 'aplicadas';

type ConfirmAction =
	| { type: 'aplicar' }
	| { type: 'desaplicar'; rows: WithholdingApplied[] }
	| null;

interface ApplyModalForm {
	fechaComprobanteRetencion: string;
	numeroComprobanteRetencion: string;
}

interface WithholdingFilters {
	nombreCliente: string;
	numeroFactura: string;
}

interface EditableWithholdingDocument extends WithholdingDocument {
	selected: boolean;
	importeRetencionEditable: string;
}

const FILTERS_DEFAULT: WithholdingFilters = {
	nombreCliente: '',
	numeroFactura: '',
};

const APPLY_MODAL_DEFAULT: ApplyModalForm = {
	fechaComprobanteRetencion: '',
	numeroComprobanteRetencion: '',
};

const formatMoneyInput = (value: number | string) => {
	const numeric = typeof value === 'number' ? value : Number(value);
	return Number.isFinite(numeric) ? numeric.toFixed(2) : '0.00';
};

const normalize = (value: string) => value.trim();

export const useWithholdingApplication = () => {
	const queryClient = useQueryClient();
	const usuario = useAuthStore((state) => state.user);
	const [mode, setMode] = useState<RetencionMode>('pendientes');
	const [filtersForm, setFiltersForm] = useState<WithholdingFilters>(FILTERS_DEFAULT);
	const [submittedFilters, setSubmittedFilters] = useState<WithholdingFilters>(FILTERS_DEFAULT);
	const [selectedCandidate, setSelectedCandidate] = useState<WithholdingClient | null>(null);
	const [selectedClient, setSelectedClient] = useState<WithholdingClient | null>(null);
	const [documentState, setDocumentState] = useState<Map<number, EditableWithholdingDocument>>(new Map());
	const [selectedAppliedRowKeys, setSelectedAppliedRowKeys] = useState<string[]>([]);
	const [pagination, setPagination] = useState({ page: 1, size: DEFAULT_PAGE_SIZE });
	const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
	const [applyModalForm, setApplyModalForm] = useState<ApplyModalForm>(APPLY_MODAL_DEFAULT);
	const [debouncedNombreCliente] = useDebounce(filtersForm.nombreCliente.trim(), 350);

	const clientRequest = useMemo<
		| {
			codEmp: number;
			codigoFideicomiso: null;
			nombreCliente: string;
			tipoConsulta: 'APLICADAS' | 'PENDIENTES';
			page: number;
			size: number;
		}
		| undefined
	>(() => {
		const canSearch = debouncedNombreCliente.length >= MIN_CLIENT_SEARCH;
		if (!canSearch) {
			return undefined;
		}

		return {
			codEmp: DEFAULT_CODEMP,
			codigoFideicomiso: null,
			nombreCliente: debouncedNombreCliente,
			tipoConsulta: mode === 'aplicadas' ? 'APLICADAS' : 'PENDIENTES',
			page: 0,
			size: DEFAULT_PAGE_SIZE,
		};
	}, [debouncedNombreCliente, mode]);

	const clientsQuery = useQuery({
		queryKey: ['withholding-clients', clientRequest],
		queryFn: async () => {
			if (!clientRequest) {
				throw new Error('Missing client search request.');
			}

			return searchWithholdingClients(clientRequest);
		},
		enabled: !!clientRequest,
		staleTime: 1000 * 30,
		placeholderData: (previousData) => previousData,
	});

	const pendingQuery = useQuery({
		queryKey: [
			'withholding-documents',
			selectedClient?.codigoCliente ?? null,
			submittedFilters.nombreCliente,
			pagination.page,
			pagination.size,
			submittedFilters.numeroFactura,
		],
		queryFn: async () =>
			getWithholdingDocuments({
				codigoCliente: selectedClient?.codigoCliente ?? null,
				nombreCliente: submittedFilters.nombreCliente || null,
				numeroDocumento: submittedFilters.numeroFactura || null,
				page: Math.max(pagination.page - 1, 0),
				size: pagination.size,
			}),
		enabled:
			mode === 'pendientes' &&
			(Boolean(selectedClient) || submittedFilters.nombreCliente.length >= MIN_CLIENT_SEARCH || !!submittedFilters.numeroFactura),
		staleTime: 1000 * 15,
		placeholderData: (previousData) => previousData,
	});

	const appliedQuery = useQuery({
		queryKey: [
			'withholding-applied',
			selectedClient?.codigoCliente ?? null,
			submittedFilters.nombreCliente,
			pagination.page,
			pagination.size,
			submittedFilters.numeroFactura,
		],
		queryFn: async () =>
			getWithholdingApplied({
				codigoCliente: selectedClient?.codigoCliente ?? null,
				nombreCliente: submittedFilters.nombreCliente || null,
				numeroDocumento: submittedFilters.numeroFactura || null,
				page: Math.max(pagination.page - 1, 0),
				size: pagination.size,
			}),
		enabled:
			mode === 'aplicadas' &&
			(Boolean(selectedClient) || submittedFilters.nombreCliente.length >= MIN_CLIENT_SEARCH || !!submittedFilters.numeroFactura),
		staleTime: 1000 * 15,
		placeholderData: (previousData) => previousData,
	});

	const applyMutation = useMutation({ mutationFn: applyWithholding });
	const disapplyMutation = useMutation({ mutationFn: disapplyWithholding });

	useEffect(() => {
		if (!clientsQuery.isError) {
			return;
		}
		const message =
			clientsQuery.error instanceof Error
				? clientsQuery.error.message
				: 'No fue posible buscar clientes con retenciones pendientes.';
		toast.error(message);
	}, [clientsQuery.error, clientsQuery.isError]);

	useEffect(() => {
		if (!pendingQuery.isError) {
			return;
		}
		const message =
			pendingQuery.error instanceof Error
				? pendingQuery.error.message
				: 'No fue posible obtener los documentos de retención.';
		toast.error(message);
	}, [pendingQuery.error, pendingQuery.isError]);

	useEffect(() => {
		if (!appliedQuery.isError) {
			return;
		}
		const message =
			appliedQuery.error instanceof Error
				? appliedQuery.error.message
				: 'No fue posible obtener las retenciones aplicadas.';
		toast.error(message);
	}, [appliedQuery.error, appliedQuery.isError]);

	useEffect(() => {
		const rows = pendingQuery.data?.content ?? [];
		setDocumentState(
			new Map(
				rows.map((documento) => [
					documento.referenciaDocumento,
					{
						...documento,
						selected: false,
						importeRetencionEditable: formatMoneyInput(documento.retencionCalculada ?? 0),
					},
				])
			)
		);
	}, [pendingQuery.data]);

	const clientOptions = clientsQuery.data?.content ?? [];
	const pendingDocuments = useMemo(() => Array.from(documentState.values()), [documentState]);
	const appliedDocuments = useMemo(() => appliedQuery.data?.content ?? [], [appliedQuery.data?.content]);
	const selectedAppliedRows = useMemo(
		() => appliedDocuments.filter((documento) => selectedAppliedRowKeys.includes(String(documento.idRetencionAplicada))),
		[appliedDocuments, selectedAppliedRowKeys]
	);
	const activeRows = mode === 'pendientes' ? pendingDocuments : appliedDocuments;
	const totalItems = mode === 'pendientes' ? pendingQuery.data?.totalElements ?? 0 : appliedQuery.data?.totalElements ?? 0;
	const totalPages = mode === 'pendientes' ? pendingQuery.data?.totalPages ?? 0 : appliedQuery.data?.totalPages ?? 0;
	const isLoadingRows = mode === 'pendientes'
		? pendingQuery.isLoading || pendingQuery.isFetching
		: appliedQuery.isLoading || appliedQuery.isFetching;

	const selectedDocuments = pendingDocuments.filter((documento) => documento.selected);
	const selectedRowKeys = selectedDocuments.map((documento) => String(documento.referenciaDocumento));
	const totalSelectedAmount = selectedDocuments.reduce(
		(acc, documento) => acc + (Number(documento.importeRetencionEditable) || 0),
		0
	);
	const selectedRetentionPercent = pendingDocuments[0]?.porcentajeRetencion ?? 0;
	const selectedDocumentsValid = selectedDocuments.length > 0 && selectedDocuments.every((documento) => {
		const value = Number(documento.importeRetencionEditable);
		return value > 0 && value <= (documento.saldoDocumento ?? 0);
	});
	const canApply = mode === 'pendientes' && selectedDocumentsValid && !applyMutation.isPending;
	const isApplying = applyMutation.isPending;
	const isDisapplying = disapplyMutation.isPending;
	const confirmOpen = confirmAction !== null;
	const confirmTitle = confirmAction?.type === 'desaplicar' ? 'Confirmar desaplicación' : 'Confirmar aplicación';
	const confirmDescription = (() => {
		if (confirmAction?.type !== 'desaplicar') {
			return 'Se aplicarán los documentos seleccionados y se actualizarán los saldos.';
		}

		if (confirmAction.rows.length > 1) {
			return `Se desaplicarán ${confirmAction.rows.length} retenciones seleccionadas y se actualizarán los saldos correspondientes.`;
		}

		return 'Se desaplicará la retención seleccionada y se actualizarán los saldos correspondientes.';
	})();
	const confirmLabel = confirmAction?.type === 'desaplicar' ? 'Desaplicar' : 'Confirmar';
	const confirmIcon = confirmAction?.type === 'desaplicar' ? 'warning' : 'info';
	const applyModalOpen = confirmAction?.type === 'aplicar';

	const updateFilter = (field: keyof WithholdingFilters, value: string) => {
		setFiltersForm((previous) => ({ ...previous, [field]: value }));
		setSelectedCandidate(null);
		setSelectedClient(null);
		setSubmittedFilters(FILTERS_DEFAULT);
	};

	const submitFilters = () => {
		const submittedNombreCliente = selectedCandidate
			? normalize(selectedCandidate.nombreCliente)
			: normalize(filtersForm.nombreCliente);

		setSubmittedFilters({
			nombreCliente: submittedNombreCliente,
			numeroFactura: normalize(filtersForm.numeroFactura),
		});
		setSelectedClient(selectedCandidate);
		setSelectedAppliedRowKeys([]);
		setPagination((previous) => ({ ...previous, page: 1 }));
	};

	const cleanFilters = () => {
		setFiltersForm(FILTERS_DEFAULT);
		setSubmittedFilters(FILTERS_DEFAULT);
		setSelectedCandidate(null);
		setSelectedClient(null);
		setSelectedAppliedRowKeys([]);
		setPagination({ page: 1, size: DEFAULT_PAGE_SIZE });
		setDocumentState(new Map());
		setConfirmAction(null);
		setMode('pendientes');
	};

	const changeSelectedCandidate = (client: WithholdingClient | null) => {
		setSelectedCandidate(client);
	};

	const setUrlParams = (params: { page?: number; size?: number }) => {
		setSelectedAppliedRowKeys([]);
		setPagination((previous) => ({
			page: params.page ?? previous.page,
			size: params.size ?? previous.size,
		}));
	};

	const toggleDocumentSelection = (row: EditableWithholdingDocument, checked: boolean) => {
		setDocumentState((previous) => {
			const next = new Map(previous);
			const current = next.get(row.referenciaDocumento);
			if (!current) {
				return previous;
			}
			next.set(row.referenciaDocumento, { ...current, selected: checked });
			return next;
		});
	};

	const toggleAllDocuments = (checked: boolean) => {
		setDocumentState((previous) => {
			const next = new Map<number, EditableWithholdingDocument>();
			previous.forEach((documento, key) => {
				next.set(key, { ...documento, selected: checked });
			});
			return next;
		});
	};

	const toggleAppliedDocumentSelection = (row: WithholdingApplied, checked: boolean) => {
		setSelectedAppliedRowKeys((previous) =>
			checked
				? Array.from(new Set([...previous, String(row.idRetencionAplicada)]))
				: previous.filter((key) => key !== String(row.idRetencionAplicada))
		);
	};

	const toggleAllAppliedDocuments = (checked: boolean) => {
		setSelectedAppliedRowKeys(
			checked ? appliedDocuments.map((documento) => String(documento.idRetencionAplicada)) : []
		);
	};

	const openApplyConfirm = () => {
		if (!canApply) {
			toast.error('Selecciona documentos válidos para aplicar retención.');
			return;
		}
		setApplyModalForm(APPLY_MODAL_DEFAULT);
		setConfirmAction({ type: 'aplicar' });
	};

	const openSelectedDisapplyConfirm = () => {
		if (!selectedAppliedRows.length) {
			toast.error('Selecciona al menos una retención aplicada para desaplicar.');
			return;
		}

		setConfirmAction({ type: 'desaplicar', rows: selectedAppliedRows });
	};

	const closeConfirm = () => {
		if (isApplying || isDisapplying) {
			return;
		}
		setConfirmAction(null);
		setApplyModalForm(APPLY_MODAL_DEFAULT);
	};

	const updateApplyModalField = (field: keyof ApplyModalForm, value: string) => {
		setApplyModalForm((previous) => ({ ...previous, [field]: value }));
	};

	const updateDocumentRetention = (referenciaDocumento: number, value: string) => {
		setDocumentState((previous) => {
			const next = new Map(previous);
			const current = next.get(referenciaDocumento);
			if (!current) {
				return previous;
			}
			next.set(referenciaDocumento, { ...current, importeRetencionEditable: value });
			return next;
		});
	};

	const confirmExecute = async () => {
		if (!confirmAction) {
			return;
		}

		const normalizedUsuario = usuario?.trim() || 'SYSTEM';

		try {
			if (confirmAction.type === 'aplicar') {
				const sourceDocument = selectedDocuments[0];
				if (!sourceDocument) {
					toast.error('Selecciona al menos un documento para aplicar retención.');
					return;
				}

				const fechaComprobanteRetencion = normalize(applyModalForm.fechaComprobanteRetencion);
				const numeroComprobanteRetencion = normalize(applyModalForm.numeroComprobanteRetencion);
				if (!fechaComprobanteRetencion) {
					toast.error('La fecha del comprobante de retención es obligatoria.');
					return;
				}
				if (!numeroComprobanteRetencion) {
					toast.error('El número del comprobante de retención es obligatorio.');
					return;
				}

				const resolvedRuc = sourceDocument.ruc ?? selectedClient?.ruc ?? null;
				if (!resolvedRuc || resolvedRuc <= 0) {
					toast.error('No se pudo identificar el RUC de la factura para aplicar retención.');
					return;
				}

				const sameRuc = selectedDocuments.every(
					(documento) => (documento.ruc ?? resolvedRuc) === resolvedRuc
				);
				if (!sameRuc) {
					toast.error('Selecciona documentos del mismo RUC para aplicar retención.');
					return;
				}

				const response = await applyMutation.mutateAsync({
					codigoCliente: null,
					ruc: resolvedRuc,
					codigoFideicomiso: 0,
					usuario: normalizedUsuario,
					fechaComprobanteRetencion,
					numeroComprobanteRetencion,
					documentos: selectedDocuments.map((documento) => ({
						referenciaDocumento: documento.referenciaDocumento,
						importeRetencion: Number(documento.importeRetencionEditable) || 0,
					})),
				});
				toast.success(response.message ?? 'Retención aplicada correctamente.');
			} else {
				const response = await disapplyMutation.mutateAsync({
					idsRetencionAplicada: confirmAction.rows.map((row) => row.idRetencionAplicada),
					usuario: normalizedUsuario,
				});
				toast.success(response.message ?? 'Retención desaplicada correctamente.');
			}

			setConfirmAction(null);
			setSelectedAppliedRowKeys([]);
			await queryClient.invalidateQueries({ queryKey: ['withholding-clients'] });
			await queryClient.invalidateQueries({ queryKey: ['withholding-documents'] });
			await queryClient.invalidateQueries({ queryKey: ['withholding-applied'] });
			if (confirmAction.type === 'aplicar') {
				setDocumentState(new Map());
				setApplyModalForm(APPLY_MODAL_DEFAULT);
			}
		} catch (error) {
			const message = error instanceof Error ? error.message : 'No fue posible procesar la retención.';
			toast.error(message);
		}
	};

	return {
		mode,
		setMode,
		filtersForm,
		submittedFilters,
		updateFilter,
		submitFilters,
		cleanFilters,
		clientOptions,
		selectedCandidate,
		changeSelectedCandidate,
		isSearchingClients: clientsQuery.isLoading || clientsQuery.isFetching,
		selectedClient,
		rows: activeRows,
		totalItems,
		totalPages,
		page: pagination.page,
		size: pagination.size,
		setUrlParams,
		isLoadingRows,
		selectedRowKeys,
		selectedAppliedRowKeys,
		selectedAppliedRows,
		totalSelectedAmount: Number(totalSelectedAmount.toFixed(2)),
		selectedRetentionPercent,
		canApply,
		canDisapplySelected: selectedAppliedRows.length > 0 && !disapplyMutation.isPending,
		isApplying,
		isDisapplying,
		confirmOpen,
		confirmTitle,
		confirmDescription,
		confirmLabel,
		confirmIcon,
		applyModalOpen,
		applyModalForm,
		updateApplyModalField,
		updateDocumentRetention,
		closeConfirm,
		openApplyConfirm,
		openSelectedDisapplyConfirm,
		confirmExecute,
		toggleDocumentSelection,
		toggleAllDocuments,
		toggleAppliedDocumentSelection,
		toggleAllAppliedDocuments,
	};
};