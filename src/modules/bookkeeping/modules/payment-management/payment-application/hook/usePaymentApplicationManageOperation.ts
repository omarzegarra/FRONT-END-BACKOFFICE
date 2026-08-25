'use client';

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { PaymentApplicationClient } from "../interfaces/response/payment-application-client.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { SyntheticEvent, useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getPaymentApplicationAssignment, savePaymentApplicationAssignment, searchPaymentApplicationClients } from "../services/payment-application.service";
import { toast } from "react-toastify";
import { getPaymentApplicationDraft, savePaymentApplicationDraft } from "../utils/payment-application-draft.storage";
import { PaymentApplicationDraft } from "../interfaces/payment-application-draft.interface";

const DEFAULT_CODEMP = 66;
const SEARCH_PAGE_SIZE = 20;
const MIN_CLIENT_SEARCH = 2;

interface SelectedClientAllocation extends PaymentApplicationClient {
	allocationId: string;
	importeAsignado: number;
}

const toAmount = (value: string | null) => {
	const parsed = Number(value ?? '0');
	return Number.isFinite(parsed) ? parsed : 0;
};

const toInteger = (value: string | null) => {
	const parsed = Number(value ?? '0');
	return Number.isFinite(parsed) ? parsed : 0;
};

const toCents = (value: number) => Math.round((value + Number.EPSILON) * 100);

const toIsoDate = (value: string | null) => {
	if (!value) {
		return new Date().toISOString().slice(0, 10);
	}

	const parts = value.split('/');
	if (parts.length !== 3) {
		return new Date().toISOString().slice(0, 10);
	}

	const [day, month, year] = parts;
	return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

export const usePaymentApplicationManageOperation = () => {
	const router = useRouter();
	const params = useParams<{ idRegistro: string }>();
	const searchParams = useSearchParams();
	const userReg = useAuthStore((state) => state.user);

	const operationId = searchParams.get('operationId') ?? params.idRegistro;
	const operationNumber = searchParams.get('numeroOperacion') ?? params.idRegistro;
	const currencyLabel = searchParams.get('moneda') ?? 'Soles';
	const accountLabel = searchParams.get('cuenta') ?? '';
	const bankLabel = searchParams.get('banco') ?? '';
	const operationAmount = toAmount(searchParams.get('importe'));
	const fechaDeposito = searchParams.get('fechaDeposito');
	const codigoBanco = toInteger(searchParams.get('codigoBanco'));
	const codigoMoneda = toInteger(searchParams.get('codigoMoneda'));

	const [codigoFideicomiso, setCodigoFideicomiso] = useState('');
	const [clientSearch, setClientSearch] = useState('');
	const [selectedCandidate, setSelectedCandidate] = useState<PaymentApplicationClient | null>(null);
	const [selectedClients, setSelectedClients] = useState<SelectedClientAllocation[]>([]);
	const [allocationErrors, setAllocationErrors] = useState<Record<string, string>>({});
	const [prefillDone, setPrefillDone] = useState(false);

	const [debouncedCodigoFideicomiso] = useDebounce(codigoFideicomiso.trim(), 350);
	const [debouncedClientSearch] = useDebounce(clientSearch.trim(), 350);

	const canSearch =
		debouncedCodigoFideicomiso.length > 0 || debouncedClientSearch.length >= MIN_CLIENT_SEARCH;

	const { data, isFetching, isError, error } = useQuery({
		queryKey: [
			'payment-application-manage-clients',
			debouncedCodigoFideicomiso,
			debouncedClientSearch,
		],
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

	const assignmentQuery = useQuery({
		queryKey: ['payment-application-assignment', operationId],
		queryFn: async () => getPaymentApplicationAssignment({ idRegistro: Number(operationId) }),
		enabled: Boolean(operationId),
		staleTime: 1000 * 30,
	});

	const saveAssignmentMutation = useMutation({
		mutationFn: savePaymentApplicationAssignment,
	});

	useEffect(() => {
		if (!isError) {
			return;
		}

		const message =
			error instanceof Error
				? error.message
				: 'No fue posible consultar clientes para la aplicacion.';
		toast.error(message);
	}, [error, isError]);

	useEffect(() => {
		if (!assignmentQuery.isError) {
			return;
		}

		const message =
			assignmentQuery.error instanceof Error
				? assignmentQuery.error.message
				: 'No fue posible recuperar la asignación prévia de la operación.';
		toast.error(message);
	}, [assignmentQuery.error, assignmentQuery.isError]);

	useEffect(() => {
		setSelectedCandidate(null);
	}, [debouncedCodigoFideicomiso]);

	useEffect(() => {
		if (prefillDone || assignmentQuery.isLoading) {
			return;
		}

		if (assignmentQuery.data?.tieneAsignacion) {
			setSelectedClients(
				assignmentQuery.data.clientes.map((cliente) => ({
					...cliente,
					codigoFideicomiso: cliente.codigoFideicomiso ?? 0,
					nombreFideicomiso: cliente.nombreFideicomiso ?? '',
					libreria: cliente.libreria ?? '',
					etiquetaVisible:
						cliente.etiquetaVisible?.trim()
							? cliente.etiquetaVisible
							: cliente.nombreCliente,
					totalDocumentosPendientes: cliente.totalDocumentosPendientes ?? 0,
					saldoPendienteTotal: Number(cliente.saldoPendienteTotal ?? 0),
					allocationId: `${cliente.codigoCliente}-${cliente.codigoFideicomiso ?? 0}`,
					importeAsignado: Number(cliente.importeAsignado ?? 0),
				}))
			);
			setPrefillDone(true);
			return;
		}

		const draft = getPaymentApplicationDraft(Number(operationId));
		if (draft?.clientes?.length) {
			setSelectedClients(
				draft.clientes.map((cliente) => ({
					codigoCliente: cliente.codigoCliente,
					nombreCliente: cliente.nombreCliente,
					codigoFideicomiso: cliente.codigoFideicomiso ?? 0,
					nombreFideicomiso: cliente.nombreFideicomiso,
					libreria: cliente.libreria,
					etiquetaVisible:
						cliente.libreria?.trim()
							? `${cliente.libreria} - ${cliente.nombreCliente}`
							: cliente.nombreCliente,
					agenteRetencion: Boolean(cliente.agenteRetencion),
					totalDocumentosPendientes: 0,
					saldoPendienteTotal: 0,
					allocationId: `${cliente.codigoCliente}-${cliente.codigoFideicomiso ?? 0}`,
					importeAsignado: cliente.importeAsignado,
				}))
			);
		}

		setPrefillDone(true);
	}, [assignmentQuery.data, assignmentQuery.isLoading, operationId, prefillDone]);

	const clientOptions = data?.content ?? [];

	const totalAssigned = useMemo(
		() => selectedClients.reduce((acc, item) => acc + item.importeAsignado, 0),
		[selectedClients]
	);

	const remainingAmount = useMemo(
		() => Number((operationAmount - totalAssigned).toFixed(2)),
		[operationAmount, totalAssigned]
	);

	const progressPercentage = useMemo(() => {
		if (operationAmount <= 0) {
			return 0;
		}

		const ratio = (totalAssigned / operationAmount) * 100;
		return Math.max(0, Math.min(100, Number(ratio.toFixed(2))));
	}, [operationAmount, totalAssigned]);

	const canContinue =
		selectedClients.length > 0 &&
		toCents(remainingAmount) === 0 &&
		selectedClients.every((item) => item.importeAsignado > 0) &&
		!Object.values(allocationErrors).some((message) => message) &&
		!saveAssignmentMutation.isPending;

	const handleBack = () => {
		router.push('/intranet/administracion/gestion-pagos/aplicacion-pagos');
	};

	const handleCandidateChange = (
		_: SyntheticEvent,
		value: PaymentApplicationClient | null
	) => {
		setSelectedCandidate(value);
	};

	const handleCandidateInputChange = (
		_: SyntheticEvent,
		value: string,
		reason: string
	) => {
		if (reason === 'input' || reason === 'clear') {
			setClientSearch(value);
		}
	};

	const addSelectedClient = () => {
		if (!selectedCandidate) {
			toast.error('Selecciona un cliente antes de agregarlo.');
			return;
		}

		const alreadyAdded = selectedClients.some(
			(item) =>
				item.codigoCliente === selectedCandidate.codigoCliente &&
				item.codigoFideicomiso === selectedCandidate.codigoFideicomiso
		);
		if (alreadyAdded) {
			toast.info('El cliente ya fue agregado a la distribucion actual.');
			return;
		}

		setSelectedClients((previous) => [
			...previous,
			{
				...selectedCandidate,
				allocationId: `${selectedCandidate.codigoCliente}-${selectedCandidate.codigoFideicomiso}`,
				importeAsignado: 0,
			},
		]);
		setSelectedCandidate(null);
		setClientSearch('');
	};

	const removeSelectedClient = (allocationId: string) => {
		setSelectedClients((previous) => previous.filter((item) => item.allocationId !== allocationId));
		setAllocationErrors((previous) => {
			if (!(allocationId in previous)) {
				return previous;
			}
			const next = { ...previous };
			delete next[allocationId];
			return next;
		});
	};

	const updateAssignedAmount = (allocationId: string, value: number | undefined) => {
		setSelectedClients((previous) => {
			const current = previous.find((item) => item.allocationId === allocationId);
			if (!current) {
				return previous;
			}

			const nextAmount = Number.isFinite(value ?? NaN) ? Math.max(value ?? 0, 0) : 0;
			const otherTotal = previous
				.filter((item) => item.allocationId !== allocationId)
				.reduce((acc, item) => acc + item.importeAsignado, 0);
			const maxAllowed = Math.max(operationAmount - otherTotal, 0);
			const normalizedAmount = Number(nextAmount.toFixed(2));

			let errorMessage = '';
			if (normalizedAmount <= 0) {
				errorMessage = 'El importe debe ser mayor a 0.';
			} else if (normalizedAmount > maxAllowed) {
				errorMessage = `Supera el monto pendiente total (${maxAllowed.toFixed(2)}).`;
			}

			setAllocationErrors((previousErrors) => ({
				...previousErrors,
				[allocationId]: errorMessage,
			}));

			if (errorMessage) {
				return previous;
			}

			return previous.map((item) =>
				item.allocationId === allocationId
					? { ...item, importeAsignado: Math.min(normalizedAmount, maxAllowed) }
					: item
			);
		});
	};

	const handleContinue = async () => {
		if (!canContinue) {
			if (Object.values(allocationErrors).some((message) => message)) {
				toast.error('Revisa los importes resaltados antes de continuar.');
			}
			return;
		}

		const payload = {
			idRegistro: Number(operationId),
			numeroOperacion: operationNumber,
			fechaDeposito: toIsoDate(fechaDeposito),
			codigoBanco,
			codigoMoneda,
			cuenta: accountLabel,
			importeDepositado: operationAmount,
			usuario: userReg,
			clientes: selectedClients.map((item) => ({
				codigoCliente: item.codigoCliente,
				codigoFideicomiso: item.codigoFideicomiso,
				nombreCliente: item.nombreCliente,
				nombreFideicomiso: item.nombreFideicomiso,
				libreria: item.libreria,
				agenteRetencion: item.agenteRetencion,
				importeAsignado: Number(item.importeAsignado.toFixed(2)),
			})),
		};

		const draft: PaymentApplicationDraft = {
			idRegistro: payload.idRegistro,
			numeroOperacion: payload.numeroOperacion,
			fechaDeposito: payload.fechaDeposito,
			codigoBanco: payload.codigoBanco,
			codigoMoneda: payload.codigoMoneda,
			cuenta: payload.cuenta,
			importeDepositado: payload.importeDepositado,
			moneda: currencyLabel,
			banco: bankLabel,
			clientes: payload.clientes,
		};

		try {
			await saveAssignmentMutation.mutateAsync(payload);
			savePaymentApplicationDraft(draft);
			router.push(
				`/intranet/administracion/gestion-pagos/aplicacion-pagos/aplicar/${payload.idRegistro}`
			);
		} catch (mutationError) {
			const message =
				mutationError instanceof Error
					? mutationError.message
					: 'No fue posible registrar la asignacion de clientes.';
			toast.error(message);
		}
	};

	return {
		operationId,
		operationNumber,
		currencyLabel,
		operationAmount,
		codigoFideicomiso,
		setCodigoFideicomiso,
		clientSearch,
		selectedCandidate,
		selectedClients,
		clientOptions,
		isSearchingClients: isFetching,
		isSavingAssignment: saveAssignmentMutation.isPending,
		isLoadingAssignment: assignmentQuery.isLoading && !prefillDone,
		remainingAmount,
		totalAssigned,
		progressPercentage,
		allocationErrors,
		canContinue,
		handleBack,
		handleCandidateChange,
		handleCandidateInputChange,
		addSelectedClient,
		removeSelectedClient,
		updateAssignedAmount,
		handleContinue,
	};
};