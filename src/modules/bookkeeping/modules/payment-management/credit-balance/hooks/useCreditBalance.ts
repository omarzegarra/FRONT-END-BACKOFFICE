'use client';

import { useRouter } from "next/navigation";
import { PaymentApplicationClientDocuments } from "../../payment-application/interfaces/response/payment-application-client-documents.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { CreditBalance } from "../interfaces/response/credit-balance.interface";
import { applyCreditBalance, getCreditBalanceClientDocuments, listCreditBalances } from "../services/credit-balance.service";
import { toast } from "react-toastify";

export interface CreditBalanceFiltersForm {
        textoBusqueda: string;
        ruc: string;
        codigoBanco: string;
        numeroOperacion: string;
        codigoMoneda: string;
}

interface EditableDocument {
        referenciaDocumento: number;
        abono: number;
        selected: boolean;
}

const FILTERS_DEFAULT: CreditBalanceFiltersForm = {
        textoBusqueda: '',
        ruc: '',
        codigoBanco: '',
        numeroOperacion: '',
        codigoMoneda: '',
};

const toNullableNumber = (value: string) => {
        const trimmed = value?.trim();
        if (!trimmed) return null;
        const parsed = Number(trimmed);
        return Number.isFinite(parsed) ? parsed : null;
};

const toCents = (value: number) => Math.round((value + Number.EPSILON) * 100);

const buildEmptyDocumentState = (detail: PaymentApplicationClientDocuments) => {
        const state = new Map<number, EditableDocument>();
        detail.documentos.forEach((documento) => {
                state.set(documento.referenciaDocumento, {
                        referenciaDocumento: documento.referenciaDocumento,
                        abono: 0,
                        selected: false,
                });
        });
        return state;
};

export const useCreditBalance = () => {
        const router = useRouter();
        const queryClient = useQueryClient();
        const usuario = useAuthStore((state) => state.user);
        const { control, handleSubmit, reset } = useForm<CreditBalanceFiltersForm>({
                defaultValues: FILTERS_DEFAULT,
                mode: 'onChange',
        });

        const [filters, setFilters] = useState<CreditBalanceFiltersForm>(FILTERS_DEFAULT);
        const [pagination, setPagination] = useState({ page: 1, size: 10 });

        const [selectedBalance, setSelectedBalance] = useState<CreditBalance | null>(null);
        const [codigoFideicomiso, setCodigoFideicomiso] = useState('');
        const [documentsDetail, setDocumentsDetail] = useState<PaymentApplicationClientDocuments | null>(null);
        const [documentState, setDocumentState] = useState<Map<number, EditableDocument>>(new Map());
        const [isDocumentsModalOpen, setIsDocumentsModalOpen] = useState(false);

        const requestParams = useMemo(() => {
                return {
                        codigoCliente: null,
                        ruc: filters.ruc.trim() || null,
                        codigoBanco: toNullableNumber(filters.codigoBanco),
                        numeroOperacion: filters.numeroOperacion.trim() || null,
                        codigoMoneda: toNullableNumber(filters.codigoMoneda),
                        textoBusqueda: filters.textoBusqueda.trim() || null,
                        page: Math.max(pagination.page - 1, 0),
                        size: pagination.size,
                };
        }, [filters, pagination.page, pagination.size]);

        const balancesQuery = useQuery({
                queryKey: ['credit-balances', requestParams],
                queryFn: async () => listCreditBalances(requestParams),
                staleTime: 1000 * 30,
                placeholderData: (previousData) => previousData,
        });

        const documentsMutation = useMutation({
                mutationFn: getCreditBalanceClientDocuments,
        });

        const applyMutation = useMutation({ mutationFn: applyCreditBalance });

        useEffect(() => {
                if (!balancesQuery.isError) return;
                const message = balancesQuery.error instanceof Error ? balancesQuery.error.message : 'No fue posible obtener los saldos disponibles.';
                toast.error(message);
        }, [balancesQuery.error, balancesQuery.isError]);

        const submitFilters = handleSubmit((values) => {
                setFilters(values);
                setPagination((previous) => ({ ...previous, page: 1 }));
                setSelectedBalance(null);
                setDocumentsDetail(null);
                setDocumentState(new Map());
        });

        const handleClean = () => {
                reset(FILTERS_DEFAULT);
                setFilters(FILTERS_DEFAULT);
                setPagination({ page: 1, size: 10 });
                setSelectedBalance(null);
                setDocumentsDetail(null);
                setDocumentState(new Map());
                setCodigoFideicomiso('');
        };

        const setUrlParams = (params: Partial<typeof pagination>) => {
                setPagination((previous) => ({ ...previous, ...params }));
        };

        const loadDocuments = async (balance: CreditBalance, fideicomisoStr: string) => {
                const fideicomiso = toNullableNumber(fideicomisoStr);

                try {
                        const detail = await documentsMutation.mutateAsync({
                                codigoCliente: balance.codigoCliente,
                                codigoFideicomiso: fideicomiso, // null para traer todo
                                nombreCliente: balance.nombreCliente,
                                nombreFideicomiso: '',
                                libreria: '',
                                agenteRetencion: false,
                        });
                        setDocumentsDetail(detail);
                        setDocumentState(buildEmptyDocumentState(detail));
                } catch (error) {
                        const message = error instanceof Error ? error.message : 'No fue posible cargar las facturas del cliente.';
                        toast.error(message);
                }
        };

        const openApplyWorkspace = (balance: CreditBalance) => {
                const params = new URLSearchParams({
                        source: 'credit-balance',
                        idVuelto: String(balance.idVuelto),
                        numeroOperacion: balance.numeroOperacion || '',
                        importe: String(balance.saldoDisponible ?? 0),
                        moneda: balance.moneda || '',
                        cuenta: balance.cuenta || '',
                        banco: balance.nombreBanco || String(balance.codigoBanco ?? ''),
                        fechaDeposito: balance.fechaRegistro || '',
                        codigoBanco: String(balance.codigoBanco ?? 0),
                        codigoMoneda: String(balance.codigoMoneda ?? 0),
                });
                router.push(
                        `/intranet/administracion/gestion-pagos/aplicacion-pagos/aplicar/${balance.idVuelto}?${params.toString()}`
                );
        };

        const closeApplyModal = () => {
                setIsDocumentsModalOpen(false);
                setSelectedBalance(null);
                setDocumentsDetail(null);
                setDocumentState(new Map());
                setCodigoFideicomiso('');
        };

        const documentos = useMemo(() => {
                if (!documentsDetail || !selectedBalance) return [];

                return documentsDetail.documentos
                        .map((documento) => {
                                const current = documentState.get(documento.referenciaDocumento) ?? {
                                        referenciaDocumento: documento.referenciaDocumento,
                                        abono: 0,
                                        selected: false,
                                };
                                return { ...documento, abono: current.abono, selected: current.selected };
                        });
        }, [documentsDetail, documentState, selectedBalance]);

        const totalApplied = useMemo(
                () => Number(documentos.reduce((acc, doc) => acc + doc.abono, 0).toFixed(2)),
                [documentos]
        );

        const remainingAmount = useMemo(
                () => Number(((selectedBalance?.saldoDisponible ?? 0) - totalApplied).toFixed(2)),
                [selectedBalance?.saldoDisponible, totalApplied]
        );

        const canApply =
                !!selectedBalance &&
                documentos.some((doc) => doc.selected && doc.abono > 0) &&
                toCents(remainingAmount) >= 0;

        const updateDocumentSelection = (referenciaDocumento: number, selected: boolean) => {
                setDocumentState((prev) => {
                        const next = new Map(prev);
                        const doc = documentos.find(d => d.referenciaDocumento === referenciaDocumento);
                        const current = next.get(referenciaDocumento) || { referenciaDocumento, abono: 0, selected: false };

                        const available = Math.max(remainingAmount, 0);
                        const suggested = Math.min(doc?.saldoPendiente ?? 0, available);

                        next.set(referenciaDocumento, {
                                ...current,
                                selected,
                                abono: selected ? (current.abono > 0 ? current.abono : Number(suggested.toFixed(2))) : 0,
                        });
                        return next;
                });
        };

        const updateAllDocumentSelection = (selected: boolean) => {
                setDocumentState(() => {
                        const next = new Map<number, EditableDocument>();
                        let available = selectedBalance?.saldoDisponible ?? 0;

                        documentos.forEach((documento) => {
                                const abono = selected
                                        ? Number(Math.min(documento.saldoPendiente, Math.max(available, 0)).toFixed(2))
                                        : 0;
                                available = Number((available - abono).toFixed(2));
                                next.set(documento.referenciaDocumento, {
                                        referenciaDocumento: documento.referenciaDocumento,
                                        selected: selected && abono > 0,
                                        abono,
                                });
                        });

                        return next;
                });
        };

        const updateDocumentAbono = (referenciaDocumento: number, value: number | undefined, saldoPendiente: number) => {
                setDocumentState((prev) => {
                        const next = new Map(prev);
                        const current = next.get(referenciaDocumento) ?? { referenciaDocumento, abono: 0, selected: false };
                        const maxAvailable = Math.max((selectedBalance?.saldoDisponible ?? 0) - totalApplied + current.abono, 0);
                        const maxAmount = Math.min(saldoPendiente, maxAvailable);
                        const normalized = Number.isFinite(value ?? NaN) ? Number(Math.max(0, Math.min(value ?? 0, maxAmount)).toFixed(2)) : 0;
                        next.set(referenciaDocumento, { referenciaDocumento, abono: normalized, selected: normalized > 0 });
                        return next;
                });
        };

        const handleApply = async () => {
                if (!canApply || !selectedBalance) return;
                try {
                        const response = await applyMutation.mutateAsync({
                                idVuelto: selectedBalance.idVuelto,
                                usuario: usuario ?? '',
                                documentos: documentos
                                        .filter((doc) => doc.selected && doc.abono > 0)
                                        .map((doc) => ({
                                                referenciaDocumento: doc.referenciaDocumento,
                                                montoAplicado: Number(doc.abono.toFixed(2)),
                                        })),
                        });
                        toast.success(response.message ?? 'Pago aplicado correctamente.');
                        closeApplyModal();
                        await queryClient.invalidateQueries({ queryKey: ['credit-balances'] });
                } catch (error) {
                        const message = error instanceof Error ? error.message : 'No fue posible aplicar el vuelto.';
                        toast.error(message);
                }
        };

        return {
                control,
                submitFilters,
                handleClean,
                dataTable: balancesQuery.data?.content ?? [],
                totalItems: balancesQuery.data?.totalElements ?? 0,
                totalPages: balancesQuery.data?.totalPages ?? 0,
                page: pagination.page,
                size: pagination.size,
                setUrlParams,
                isFetchingDataTable: balancesQuery.isFetching || balancesQuery.isLoading,
                selectedBalance,
                isDocumentsModalOpen,
                codigoFideicomiso,
                setCodigoFideicomiso,
                documentsDetail,
                documentos,
                totalApplied,
                remainingAmount,
                isLoadingDocuments: documentsMutation.isPending,
                isApplying: applyMutation.isPending,
                canApply,
                openApplyWorkspace,
                closeApplyModal,
                // loadDocuments: () => selectedBalance && loadDocuments(selectedBalance, codigoFideicomiso),
                updateDocumentSelection,
                updateAllDocumentSelection,
                updateDocumentAbono,
                handleApply,
        };
};