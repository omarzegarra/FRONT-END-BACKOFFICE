import { useParams, useRouter, useSearchParams } from "next/navigation";
import { PaymentApplicationClientDocuments } from "../interfaces/response/payment-application-client-documents.interface";
import { PaymentApplicationClient } from "../interfaces/response/payment-application-client.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from "react";
import { PaymentApplicationDraft } from "../interfaces/payment-application-draft.interface";
import { useDebounce } from "use-debounce";
import { clearPaymentApplicationDraft, getPaymentApplicationDraft, savePaymentApplicationDraft } from "../utils/payment-application-draft.storage";
import { useMutation, useQuery } from "@tanstack/react-query";
import { applyPaymentApplication, getPaymentApplicationAssignment, getPaymentApplicationClientDocuments, searchPaymentApplicationClients } from "../services/payment-application.service";
import { getTipoCambioSunat } from "@global/services/tipo-cambio.service";
import { toast } from "react-toastify";
import { applyCreditBalance } from "../../credit-balance/services/credit-balance.service";

const DEFAULT_CODEMP = 66;
const SEARCH_PAGE_SIZE = 20;
const MIN_CLIENT_SEARCH = 2;

interface EditableDocument {
	referenciaDocumento: number;
	abono: number;
	selected: boolean;
}

interface SelectedClient extends PaymentApplicationClient {
	allocationId: string;
}

const toCents = (value: number) => Math.round((value + Number.EPSILON) * 100);

const toAmount = (value: string | null) => {
	const parsed = Number(value ?? '0');
	return Number.isFinite(parsed) ? parsed : 0;
};

const toInteger = (value: string | null) => {
	const parsed = Number(value ?? '0');
	return Number.isFinite(parsed) ? parsed : 0;
};

const buildEmptyAllocationState = (cliente: PaymentApplicationClientDocuments) => {
	const allocation = new Map<number, EditableDocument>();
	cliente.documentos.forEach((documento) => {
		allocation.set(documento.referenciaDocumento, {
			referenciaDocumento: documento.referenciaDocumento,
			abono: 0,
			selected: false,
		});
	});
	return allocation;
};

export const usePaymentApplicationApply = () => {
	const router = useRouter();
	const params = useParams<{ idRegistro: string }>();
	const searchParams = useSearchParams();
	const userReg = useAuthStore((state) => state.user);

	const operationId = Number(searchParams.get('operationId') ?? params.idRegistro ?? '0');
	const source = searchParams.get('source') === 'credit-balance' ? 'DEVOLUCION_XDEV' : 'APLICACION';
	const isCreditBalanceSource = source === 'DEVOLUCION_XDEV';
	const balanceId = Number(searchParams.get('idVuelto') ?? params.idRegistro ?? '0');
	const [draft, setDraft] = useState<PaymentApplicationDraft | null>(null);
	const [selectedClients, setSelectedClients] = useState<SelectedClient[]>([]);
	const [clientDocuments, setClientDocuments] = useState<PaymentApplicationClientDocuments[]>([]);
	const [expanded, setExpanded] = useState<Record<number, boolean>>({});
	const [documentState, setDocumentState] = useState<Map<number, Map<number, EditableDocument>>>(new Map());
	const [prefillDone, setPrefillDone] = useState(false);
	const [codigoFideicomiso, setCodigoFideicomiso] = useState('');
	const [clientSearch, setClientSearch] = useState('');
	const [selectedCandidate, setSelectedCandidate] = useState<PaymentApplicationClient | null>(null);

	const [debouncedCodigoFideicomiso] = useDebounce(codigoFideicomiso.trim(), 350);
	const [debouncedClientSearch] = useDebounce(clientSearch.trim(), 350);
	const canSearch =
		debouncedCodigoFideicomiso.length > 0 || debouncedClientSearch.length >= MIN_CLIENT_SEARCH;

	useEffect(() => {
		const currentDraft = getPaymentApplicationDraft(operationId);
		if (
			currentDraft &&
			(currentDraft.origen ?? 'APLICACION') === source &&
			(!isCreditBalanceSource || currentDraft.idVuelto === balanceId)
		) {
			if (isCreditBalanceSource) {
				setDraft({
					...currentDraft,
					idRegistro: operationId,
					origen: source,
					idVuelto: balanceId,
					numeroOperacion: searchParams.get('numeroOperacion') ?? params.idRegistro,
					fechaDeposito: searchParams.get('fechaDeposito') ?? new Date().toISOString().slice(0, 10),
					codigoBanco: toInteger(searchParams.get('codigoBanco')),
					codigoMoneda: toInteger(searchParams.get('codigoMoneda')),
					cuenta: searchParams.get('cuenta') ?? '',
					importeDepositado: toAmount(searchParams.get('importe')),
					moneda: searchParams.get('moneda') ?? 'Soles',
					banco: searchParams.get('banco') ?? '',
				});
				return;
			}
			setDraft(currentDraft);
			return;
		}

		const operationDraft: PaymentApplicationDraft = {
			idRegistro: operationId,
			origen: source,
			idVuelto: isCreditBalanceSource ? balanceId : undefined,
			numeroOperacion: searchParams.get('numeroOperacion') ?? params.idRegistro,
			fechaDeposito: searchParams.get('fechaDeposito') ?? new Date().toISOString().slice(0, 10),
			codigoBanco: toInteger(searchParams.get('codigoBanco')),
			codigoMoneda: toInteger(searchParams.get('codigoMoneda')),
			cuenta: searchParams.get('cuenta') ?? '',
			importeDepositado: toAmount(searchParams.get('importe')),
			moneda: searchParams.get('moneda') ?? 'Soles',
			banco: searchParams.get('banco') ?? '',
			clientes: [],
		};
		setDraft(operationDraft);
	}, [balanceId, isCreditBalanceSource, operationId, params.idRegistro, searchParams, source]);

	const assignmentQuery = useQuery({
		queryKey: ['payment-application-assignment', operationId],
		queryFn: async () => getPaymentApplicationAssignment({ idRegistro: operationId }),
		enabled: !isCreditBalanceSource && operationId > 0,
		staleTime: 1000 * 30,
	});

	const clientsQuery = useQuery({
		queryKey: ['payment-application-apply-clients', debouncedCodigoFideicomiso, debouncedClientSearch],
		queryFn: async () =>
			searchPaymentApplicationClients({
				codEmp: DEFAULT_CODEMP,
				codigoFideicomiso: debouncedCodigoFideicomiso || null,
				nombreCliente: debouncedClientSearch || null,
				page: 0,
				size: SEARCH_PAGE_SIZE,
			}),
		enabled: canSearch,
		staleTime: 1000 * 30,
	});

	const clientDocumentsMutation = useMutation({
		mutationFn: getPaymentApplicationClientDocuments,
	});

	const applyMutation = useMutation({ mutationFn: applyPaymentApplication });
	const tipoCambioQuery = useQuery({
		queryKey: ['sunat-tipo-cambio'],
		queryFn: getTipoCambioSunat,
		staleTime: 1000 * 60 * 10,
	});

	const convertToOperationCurrency = useCallback((amount: number, documentCurrency: number) => {
		if (!draft || documentCurrency === draft.codigoMoneda) {
			return amount;
		}
		const exchangeRate = tipoCambioQuery.data?.venta;
		if (!exchangeRate || !Number.isFinite(exchangeRate) || exchangeRate <= 0) {
			return 0;
		}
		if (documentCurrency === 2 && draft.codigoMoneda === 1) {
			return Number((amount * exchangeRate).toFixed(2));
		}
		if (documentCurrency === 1 && draft.codigoMoneda === 2) {
			return Number((amount / exchangeRate).toFixed(2));
		}
		return amount;
	}, [draft, tipoCambioQuery.data?.venta]);

	useEffect(() => {
		if (isCreditBalanceSource || prefillDone || assignmentQuery.isLoading || !draft) {
			return;
		}

		const hydrateExistingClients = async () => {
			const assignmentClients =
				assignmentQuery.data?.tieneAsignacion ? assignmentQuery.data.clientes : getPaymentApplicationDraft(operationId)?.clientes ?? [];

			if (!assignmentClients.length) {
				setPrefillDone(true);
				return;
			}

			try {
				const hydrated = await Promise.all(
					assignmentClients.map(async (cliente) => {
						const detail = await getPaymentApplicationClientDocuments({
							codigoCliente: cliente.codigoCliente,
							codigoFideicomiso: cliente.codigoFideicomiso ?? 0,
							nombreCliente: cliente.nombreCliente,
							nombreFideicomiso: cliente.nombreFideicomiso ?? '',
							libreria: cliente.libreria ?? '',
							agenteRetencion: Boolean(cliente.agenteRetencion),
						});

						return {
							selected: {
								codigoCliente: cliente.codigoCliente,
								nombreCliente: cliente.nombreCliente,
								codigoFideicomiso: cliente.codigoFideicomiso ?? 0,
								nombreFideicomiso: cliente.nombreFideicomiso ?? '',
								libreria: cliente.libreria ?? '',
								etiquetaVisible:
									cliente.etiquetaVisible?.trim()
										? cliente.etiquetaVisible
										: cliente.libreria?.trim()
											? `${cliente.libreria} - ${cliente.nombreCliente}`
											: cliente.nombreCliente,
								agenteRetencion: Boolean(cliente.agenteRetencion),
								totalDocumentosPendientes: detail.totalDocumentosPendientes,
								saldoPendienteTotal: Number(detail.saldoPendienteTotal ?? 0),
								allocationId: `${cliente.codigoCliente}-${cliente.codigoFideicomiso ?? 0}`,
							},
							detail,
							importeAsignado: Number(cliente.importeAsignado ?? 0),
						};
					})
				);

				setSelectedClients(hydrated.map((item) => item.selected));
				setClientDocuments(hydrated.map((item) => item.detail));
				setExpanded(
					hydrated.reduce<Record<number, boolean>>((acc, item, index) => {
						acc[item.detail.codigoCliente] = index === 0;
						return acc;
					}, {})
				);
				setDocumentState(() => {
					const next = new Map<number, Map<number, EditableDocument>>();
					hydrated.forEach((item) => {
						next.set(item.detail.codigoCliente, buildEmptyAllocationState(item.detail));
					});
					return next;
				});
			} catch (error) {
				const message =
					error instanceof Error ? error.message : 'No fue posible recuperar los documentos de la operación.';
				toast.error(message);
			} finally {
				setPrefillDone(true);
			}
		};

		void hydrateExistingClients();
	}, [assignmentQuery.data, assignmentQuery.isLoading, draft, isCreditBalanceSource, operationId, prefillDone]);

	useEffect(() => {
		if (!draft) {
			return;
		}
		const nextDraft: PaymentApplicationDraft = {
			...draft,
			clientes: selectedClients.map((cliente) => ({
				codigoCliente: cliente.codigoCliente,
				codigoFideicomiso: cliente.codigoFideicomiso,
				nombreCliente: cliente.nombreCliente,
				nombreFideicomiso: cliente.nombreFideicomiso,
				libreria: cliente.libreria,
				agenteRetencion: cliente.agenteRetencion,
				importeAsignado: 0,
			})),
		};
		setDraft(nextDraft);
		savePaymentApplicationDraft(nextDraft);
	}, [draft?.idRegistro, selectedClients]);

	const clientsView = useMemo(() => {
		return clientDocuments.map((cliente) => {
			const state = documentState.get(cliente.codigoCliente) ?? new Map<number, EditableDocument>();
			const documentos = cliente.documentos.map((documento) => {
				const current = state.get(documento.referenciaDocumento) ?? {
					referenciaDocumento: documento.referenciaDocumento,
					abono: 0,
					selected: false,
				};
				return { ...documento, abono: current.abono, selected: current.selected };
			});
			const totalAbonado = documentos.reduce(
				(acc, documento) => acc + convertToOperationCurrency(documento.abono, documento.codigoMoneda),
				0
			);
			const hasOverAllocation = documentos.some(
				(documento) => documento.abono < 0 || documento.abono > documento.saldoPendiente
			);

			return {
				...cliente,
				importeAsignado: Number(totalAbonado.toFixed(2)),
				documentos,
				totalAbonado: Number(totalAbonado.toFixed(2)),
				hasOverAllocation,
			};
		});
	}, [clientDocuments, convertToOperationCurrency, documentState]);

	const totalApplied = useMemo(
		() => clientsView.reduce((acc, cliente) => acc + cliente.totalAbonado, 0),
		[clientsView]
	);

	const remainingAmount = useMemo(
		() => Number(((draft?.importeDepositado ?? 0) - totalApplied).toFixed(2)),
		[draft?.importeDepositado, totalApplied]
	);

	const progressPercentage = useMemo(() => {
		const operationAmount = draft?.importeDepositado ?? 0;
		if (operationAmount <= 0) {
			return 0;
		}
		const ratio = (totalApplied / operationAmount) * 100;
		return Math.max(0, Math.min(100, Number(ratio.toFixed(2))));
	}, [draft?.importeDepositado, totalApplied]);

	const canApply =
		selectedClients.length > 0 &&
		toCents(totalApplied) > 0 &&
		toCents(remainingAmount) >= 0 &&
		clientsView.every(
			(cliente) =>
				!cliente.hasOverAllocation &&
				cliente.documentos.some((documento) => documento.selected && documento.abono > 0)
		);

	const handleBack = () =>
		router.push(
			isCreditBalanceSource
				? '/intranet/administracion/gestion-pagos/saldo-favor'
				: '/intranet/administracion/gestion-pagos/aplicacion-pagos'
		);

	const handleCandidateChange = (_: SyntheticEvent, value: PaymentApplicationClient | null) => {
		setSelectedCandidate(value);
		setClientSearch(value?.etiquetaVisible ?? '');
	};

	const handleCandidateInputChange = (_: SyntheticEvent, value: string, reason: string) => {
		if (reason === 'input' || reason === 'clear' || reason === 'reset') {
			setClientSearch(value);
		}
	};

	const addSelectedClient = async () => {
		if (!selectedCandidate) {
			toast.error('Selecciona un cliente antes de agregarlo.');
			return;
		}

		const allocationId = `${selectedCandidate.codigoCliente}-${selectedCandidate.codigoFideicomiso}`;
		const alreadyAdded = selectedClients.some((item) => item.allocationId === allocationId);
		if (alreadyAdded) {
			toast.info('El cliente ya fue agregado en esta operación.');
			return;
		}

		try {
			const detail = await clientDocumentsMutation.mutateAsync({
				codigoCliente: selectedCandidate.codigoCliente,
				codigoFideicomiso: selectedCandidate.codigoFideicomiso,
				nombreCliente: selectedCandidate.nombreCliente,
				nombreFideicomiso: selectedCandidate.nombreFideicomiso,
				libreria: selectedCandidate.libreria,
				agenteRetencion: selectedCandidate.agenteRetencion,
			});

			setSelectedClients((previous) => [
				...previous,
				{
					...selectedCandidate,
					allocationId,
				},
			]);
			setClientDocuments((previous) => [...previous, detail]);
			setExpanded((previous) => ({ ...previous, [detail.codigoCliente]: true }));
			setDocumentState((previous) => {
				const next = new Map(previous);
				next.set(detail.codigoCliente, buildEmptyAllocationState(detail));
				return next;
			});
			setSelectedCandidate(null);
			setClientSearch('');
			setCodigoFideicomiso('');
		} catch (error) {
			const message =
				error instanceof Error ? error.message : 'No fue posible cargar las facturas del cliente.';
			toast.error(message);
		}
	};

	const removeSelectedClient = (allocationId: string) => {
		const target = selectedClients.find((item) => item.allocationId === allocationId);
		if (!target) {
			return;
		}

		setSelectedClients((previous) => previous.filter((item) => item.allocationId !== allocationId));
		setClientDocuments((previous) =>
			previous.filter(
				(item) =>
					!(
						item.codigoCliente === target.codigoCliente &&
						item.codigoFideicomiso === target.codigoFideicomiso
					)
			)
		);
		setDocumentState((previous) => {
			const next = new Map(previous);
			next.delete(target.codigoCliente);
			return next;
		});
		setExpanded((previous) => {
			const next = { ...previous };
			delete next[target.codigoCliente];
			return next;
		});
	};

	const toggleExpanded = (codigoCliente: number) => {
		setExpanded((previous) => ({ ...previous, [codigoCliente]: !previous[codigoCliente] }));
	};

	const updateDocumentSelection = (codigoCliente: number, referenciaDocumento: number, selected: boolean) => {
		setDocumentState((previous) => {
			const next = new Map(previous);
			const currentClient = clientDocuments.find((item) => item.codigoCliente === codigoCliente);
			const currentDocument = currentClient?.documentos.find(
				(item) => item.referenciaDocumento === referenciaDocumento
			);
			const clientDocumentsState = new Map(next.get(codigoCliente) ?? new Map<number, EditableDocument>());
			const current = clientDocumentsState.get(referenciaDocumento) ?? {
				referenciaDocumento,
				abono: 0,
				selected: false,
			};
			clientDocumentsState.set(referenciaDocumento, {
				...current,
				selected,
				abono: selected
					? current.abono > 0
						? current.abono
						: Number((currentDocument?.saldoPendiente ?? 0).toFixed(2))
					: 0,
			});
			next.set(codigoCliente, clientDocumentsState);
			return next;
		});
	};

	const updateAllDocumentSelection = (codigoCliente: number, selected: boolean) => {
		setDocumentState((previous) => {
			const next = new Map(previous);
			const currentClient = clientDocuments.find((item) => item.codigoCliente === codigoCliente);
			if (!currentClient) {
				return previous;
			}

			const clientDocumentsState = new Map(next.get(codigoCliente) ?? new Map<number, EditableDocument>());
			currentClient.documentos.forEach((documento) => {
				clientDocumentsState.set(documento.referenciaDocumento, {
					referenciaDocumento: documento.referenciaDocumento,
					abono: selected ? Number(documento.saldoPendiente.toFixed(2)) : 0,
					selected,
				});
			});
			next.set(codigoCliente, clientDocumentsState);
			return next;
		});
	};

	const updateDocumentAbono = (
		codigoCliente: number,
		referenciaDocumento: number,
		value: number | undefined,
		saldoPendiente: number
	) => {
		setDocumentState((previous) => {
			const next = new Map(previous);
			const clientDocumentsState = new Map(next.get(codigoCliente) ?? new Map<number, EditableDocument>());
			const normalized = Number.isFinite(value ?? NaN)
				? Number(Math.max(0, Math.min(value ?? 0, saldoPendiente)).toFixed(2))
				: 0;
			clientDocumentsState.set(referenciaDocumento, {
				referenciaDocumento,
				abono: normalized,
				selected: normalized > 0,
			});
			next.set(codigoCliente, clientDocumentsState);
			return next;
		});
	};

	const handleApply = async () => {
		if (!canApply) {
			if (toCents(remainingAmount) < 0) {
				toast.error('La suma de facturas seleccionadas no puede superar el monto neto de la operación.');
				return;
			}
			toast.error('Debes seleccionar al menos un documento con abono válido para aplicar el pago.');
			return;
		}
		if (!draft) {
			toast.error('No existe una operación vigente para procesar.');
			return;
		}

		try {
			const payload = {
				idRegistro: draft.idRegistro,
				numeroOperacion: draft.numeroOperacion,
				fechaDeposito: draft.fechaDeposito,
				codigoBanco: draft.codigoBanco,
				codigoMoneda: draft.codigoMoneda,
				cuenta: draft.cuenta,
				importeDepositado: draft.importeDepositado,
				usuario: userReg ?? '',
				clientes: clientsView.map((cliente) => ({
					codigoCliente: cliente.codigoCliente,
					codigoFideicomiso: cliente.codigoFideicomiso,
					nombreCliente: cliente.nombreCliente,
					nombreFideicomiso: cliente.nombreFideicomiso,
					libreria: cliente.libreria,
					agenteRetencion: cliente.agenteRetencion,
					importeAsignado: Number(cliente.totalAbonado.toFixed(2)),
					documentos: cliente.documentos
						.filter((documento) => documento.selected && documento.abono > 0)
						.map((documento) => ({
							referenciaDocumento: documento.referenciaDocumento,
							montoAplicado: Number(documento.abono.toFixed(2)),
						})),
				})),
			};

			const response = isCreditBalanceSource
				? await applyCreditBalance({
					idVuelto: draft.idVuelto ?? balanceId,
					usuario: userReg ?? '',
					documentos: payload.clientes.flatMap((cliente) => cliente.documentos),
				})
				: await applyMutation.mutateAsync(payload);
			clearPaymentApplicationDraft(draft.idRegistro);
			toast.success(response.message ?? 'Pago aplicado correctamente.');
			router.push(
				isCreditBalanceSource
					? '/intranet/facturacion/cxc-st/gestion-pagos/saldo-favor'
					: '/intranet/facturacion/cxc-st/gestion-pagos/aplicacion-pagos' 
			);
		} catch (mutationError) {
			const message =
				mutationError instanceof Error ? mutationError.message : 'No fue posible aplicar el pago.';
			toast.error(message);
		}
	};

	return {
		draft,
		isCreditBalanceSource,
		selectedClients,
		codigoFideicomiso,
		clientSearch,
		selectedCandidate,
		clientOptions: clientsQuery.data?.content ?? [],
		isSearchingClients: clientsQuery.isFetching,
		isLoadingAssignment: assignmentQuery.isLoading && !prefillDone,
		isLoadingClientDocuments: clientDocumentsMutation.isPending,
		totalApplied,
		remainingAmount,
		progressPercentage,
		clientes: clientsView,
		tipoCambioInfo: tipoCambioQuery.data ?? null,
		expanded,
		isApplying: applyMutation.isPending,
		canApply,
		setCodigoFideicomiso,
		handleBack,
		handleCandidateChange,
		handleCandidateInputChange,
		addSelectedClient,
		removeSelectedClient,
		toggleExpanded,
		updateDocumentSelection,
		updateAllDocumentSelection,
		updateDocumentAbono,
		handleApply,
	};
};