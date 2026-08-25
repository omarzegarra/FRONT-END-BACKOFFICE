import { useRouter } from "next/navigation";
import { useQueryParamsDesaplicacionStore } from "../../store/useQueryParamsDesaplicacionStore";
import { useEffect, useMemo, useState } from "react";
import { buscarFacturasDesaplicacion, FacturaDesaplicacion } from "../../services/desaplicacion.service";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useDesaplicacionTable = () => {
  const router = useRouter();

  const bodyRequest = useQueryParamsDesaplicacionStore((state) => state.bodyRequest);
  const page = useQueryParamsDesaplicacionStore((state) => state.page);
  const size = useQueryParamsDesaplicacionStore((state) => state.size);
  const setPagination = useQueryParamsDesaplicacionStore((state) => state.setPagination);

  const [selectedRows, setSelectedRows] = useState<FacturaDesaplicacion[]>([]);

  const requestParams = useMemo(
    () => ({
      numeroFactura: bodyRequest.numeroFactura || null,
      numeroOperacion: bodyRequest.numeroOperacion || null,
      nombreCliente: bodyRequest.nombreCliente || null,
      libreria: bodyRequest.libreria || null,
      estadoPago: bodyRequest.estadoPago || "TODAS",
      page: Math.max(page - 1, 0),
      size,
    }),
    [bodyRequest, page, size]
  );

  const { data, isFetching, isError, error } = useQuery({
    queryKey: ["desaplicacion-facturas-list", requestParams],
    queryFn: () => buscarFacturasDesaplicacion(requestParams),
    enabled: true,
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    if (!isError) {
      return;
    }
    const message = error instanceof Error ? error.message : "No fue posible cargar las facturas a desaplicar.";
    toast.error(message);
  }, [error, isError]);

  const dataTable = data?.content ?? [];
  const totalItems = data?.totalElements ?? 0;
  const totalPages = data?.totalPages ?? 0;

  const selectedIds = useMemo(
    () => new Set(selectedRows.map((row) => row.idRegistroPago).filter((value): value is number => Boolean(value))),
    [selectedRows]
  );

  const setUrlParams = (params: { page?: number; size?: number }) => {
    setPagination(params.page ?? page, params.size ?? size);
  };

  const toggleRow = (row: FacturaDesaplicacion, checked: boolean) => {
    if (!row.tienePagoRelacionado) {
      return;
    }

    setSelectedRows((previous) => {
      if (checked) {
        if (!row.idRegistroPago) {
          return previous;
        }
        if (previous.some((item) => item.idRegistroPago === row.idRegistroPago)) {
          return previous;
        }
        return [...previous, row];
      }

      return previous.filter((item) => item.idRegistroPago !== row.idRegistroPago);
    });
  };

  const toggleAll = (checked: boolean) => {
    if (!checked) {
      setSelectedRows([]);
      return;
    }

    setSelectedRows(dataTable.filter((row) => row.tienePagoRelacionado));
  };

  const openOperationDetail = (row: FacturaDesaplicacion) => {
    if (!row.idRegistroPago) {
      toast.error("La operación seleccionada no tiene identificador de pago.");
      return;
    }
    router.push(`/intranet/facturacion/cxc-st/gestion-pagos/desaplicacion/gestionar/${row.idRegistroPago}`);
  };

  const handleOpenDetail = (row: FacturaDesaplicacion) => {
    openOperationDetail(row);
  };

  const handleOpenExecuteWorkspace = () => {
    if (!selectedRows.length) {
      toast.error("Selecciona una operación para desaplicar.");
      return;
    }

    if (selectedRows.length > 1) {
      toast.error("Gestiona una operación a la vez para revisar las facturas aplicadas.");
      return;
    }

    openOperationDetail(selectedRows[0]);
  };

  return {
    dataTable,
    totalItems,
    totalPages,
    page,
    size,
    isFetching,
    selectedRows,
    selectedIds,
    setUrlParams,
    toggleRow,
    toggleAll,
    handleOpenDetail,
    handleOpenExecuteWorkspace,
  };
};