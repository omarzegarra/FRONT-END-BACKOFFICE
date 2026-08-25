'use client';

import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { buscarFacturasDesaplicacion, ejecutarDesaplicacionFacturas, previsualizarDesaplicacionFacturas } from "../services/desaplicacion.service";
import { toast } from "react-toastify";

export const useDesaplicacionManageOperation = () => {
  const router = useRouter();
  const params = useParams<{ idRegistro: string }>();
  const usuario = useAuthStore((state) => state.user);
  const idRegistroPago = Number(params?.idRegistro);

  const [selectedReferences, setSelectedReferences] = useState<Set<number>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);

  const previewMutation = useMutation({
    mutationFn: previsualizarDesaplicacionFacturas,
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const executeMutation = useMutation({
    mutationFn: ejecutarDesaplicacionFacturas,
    onSuccess: (result) => {
      toast.success(
        `Desaplicacion completada: ${result.facturasProcesadas} factura(s), ${result.relacionesEliminadas} relacion(es) eliminada(s).`
      );
      router.push('/intranet/facturacion/cxc-st/gestion-pagos/desaplicacion');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  useEffect(() => {
    if (Number.isFinite(idRegistroPago) && idRegistroPago > 0 && !previewMutation.data && !previewMutation.isPending) {
      previewMutation.mutate([idRegistroPago]);
    }
  }, [idRegistroPago, previewMutation]);

  const rows = useMemo(() => {
    const source = previewMutation.data?.facturas ?? [];
    const seen = new Set<string>();
    return source.filter((row) => {
      const key = `${row.idRegistroPago}-${row.referenciaDocumento}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }, [previewMutation.data?.facturas]);
  const operation = rows[0] ?? null;
  const numeroOperacion = operation?.numeroOperacion ?? null;

  const summaryQuery = useQuery({
    queryKey: ['desaplicacion-summary', numeroOperacion],
    queryFn: async () => {
      if (!numeroOperacion) {
        return [];
      }
      const response = await buscarFacturasDesaplicacion({
        numeroOperacion,
        numeroFactura: null,
        nombreCliente: null,
        libreria: null,
        estadoPago: null,
        page: 0,
        size: 200,
      });
      return response.content;
    },
    enabled: Boolean(numeroOperacion),
  });

  const summaryRows = useMemo(() => {
    const source = summaryQuery.data ?? [];
    const seen = new Set<string>();
    return source.filter((row) => {
      const key = `${row.idRegistroPago}-${row.referenciaDocumento}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }, [summaryQuery.data]);

  // Usar rows (preview del depósito específico) para calcular el total seleccionado.
  // summaryRows devuelve UNA fila por depósito — los referenciaDocumento de facturas
  // individuales no matchean → totalSeleccionado=0 → botón Desaplicar siempre desactivado.
  const totalSeleccionado = rows.reduce((total, row) => {
    if (!selectedReferences.has(row.referenciaDocumento)) {
      return total;
    }
    return total + Number(row.importePagado ?? 0);
  }, 0);

  const handleBack = () => {
    router.push('/intranet/administracion/gestion-pagos/desaplicacion');
  };

  const toggleReference = (referenciaDocumento: number, checked: boolean) => {
    setSelectedReferences((previous) => {
      const next = new Set(previous);
      if (checked) {
        next.add(referenciaDocumento);
      } else {
        next.delete(referenciaDocumento);
      }
      return next;
    });
  };

  const toggleAllReferences = (checked: boolean) => {
    setSelectedReferences((previous) => {
      if (!checked) {
        return new Set();
      }

      const next = new Set(previous);
      rows.forEach((row) => {
        next.add(row.referenciaDocumento);
      });
      return next;
    });
  };

  const handleExecute = () => {
    if (!operation?.idRegistroPago) {
      toast.error('No se encontro la operación a desaplicar.');
      return;
    }

    if (!usuario?.trim()) {
      toast.error('No se pudo obtener el usuario autenticado.');
      return;
    }

    const selectedRows = rows.filter((row) => selectedReferences.has(row.referenciaDocumento));
    if (!selectedRows.length) {
      toast.error('Selecciona al menos una factura aplicada para desaplicar.');
      return;
    }

    setConfirmOpen(true);
  };

  const closeConfirm = () => {
    if (executeMutation.isPending) {
      return;
    }
    setConfirmOpen(false);
  };

  const confirmExecute = async () => {
    if (!operation?.idRegistroPago) {
      toast.error('No se encontro la operación a desaplicar.');
      return;
    }

    if (!usuario?.trim()) {
      toast.error('No se pudo obtener el usuario autenticado.');
      return;
    }

    const selectedRows = rows.filter((row) => selectedReferences.has(row.referenciaDocumento));
    if (!selectedRows.length) {
      toast.error('Selecciona al menos una factura aplicada para desaplicar.');
      return;
    }

    try {
      await executeMutation.mutateAsync({
        idsRegistroPago: [operation.idRegistroPago],
        facturas: selectedRows.map((row) => ({
          idRegistroPago: operation.idRegistroPago,
          referenciaDocumento: row.referenciaDocumento,
          montoDesaplicar: Number(row.montoMaximoDesaplicable ?? row.importePagado ?? 0),
        })),
        usuario,
      });
      setConfirmOpen(false);
    } catch {
      // El toast ya se maneja en onError; mantenemos el modal abierto para reintento.
    }
  };

  return {
    operation,
    rows,
    summaryRows,
    selectedReferences,
    totalSeleccionado,
    isLoading: previewMutation.isPending || summaryQuery.isPending,
    isExecuting: executeMutation.isPending,
    confirmOpen,
    handleBack,
    closeConfirm,
    confirmExecute,
    toggleReference,
    toggleAllReferences,
    handleExecute,
  };
};