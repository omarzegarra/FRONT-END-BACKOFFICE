"use client";

import { useEffect, useMemo, useState } from "react";
import { PagoMasivoFilterBox } from "./filterbox/PagoMasivoFilterBox";
import { PagoMasivoTable } from "./table/PagoMasivoTable";
import { PagoMasivoConfirmModal } from "./confirm/PagoMasivoConfirmModal";
import { usePagosMasivos } from "modules/notarias-proveedores/hooks/usePagosMasivos";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const PagosMasivosMain = () => {
  const {
    filter,
    clientes,
    proveedores,
    loadingClientes,
    loadingProveedores,
    handleChangeEmpresa,
    handleChangePagador,
    handleChangeProveedor,
    handleFiltrar,
    canFiltrar,
    canProcesar,

    data,
    loadingPagos,
    refetchPagos,

    page,
    setPage,
    size,
    setSize,

    selected,
    setSelected,

    appliedFilter,
    procesarMutation,
  } = usePagosMasivos();

  const [openConfirm, setOpenConfirm] = useState(false);
  const [comprobanteFilter, setComprobanteFilter] = useState("");
  const { setLoader } = useLoaderStore();

  useEffect(() => {
    setLoader(procesarMutation.isPending);
  }, [procesarMutation.isPending, setLoader]);

  const filteredData = useMemo(() => {
    if (!comprobanteFilter.trim()) return data;
    const term = comprobanteFilter.trim().toLowerCase();
    return data.filter((item) => item.comprobante?.toLowerCase().includes(term));
  }, [data, comprobanteFilter]);

  const pagadorLibreria = useMemo(() => {
    const c = clientes.find((c) => c.id === filter.pagadorId);
    return c?.libreria;
  }, [clientes, filter.pagadorId]);

  const handleProcesar = () => {
    if (selected.length === 0) return;
    setOpenConfirm(true);
  };

  const handleConfirm = async (bancoId: number, cuentaCodigo: string, cuentaDesc: string) => {
    const filteredRows = data
      .filter((item) => selected.includes(item.comprobante))
      .map((item) => ({
        ...item,
        libreria: pagadorLibreria,
        idproveedor: appliedFilter?.proveedorId ?? filter.proveedorId,
      }));

    await procesarMutation.mutateAsync({
      filteredRows,
      cuentaCodigo,
      cuentaDesc,
    });

    setOpenConfirm(false);
    setSelected([]);
    refetchPagos();
  };

  return (
    <div className="w-full min-h-dvh space-y-4 p-4">
      <PagoMasivoFilterBox
        empresaId={filter.empresaId}
        pagadorId={filter.pagadorId}
        proveedorId={filter.proveedorId}
        comprobante={comprobanteFilter}
        clientes={clientes}
        proveedores={proveedores}
        loadingClientes={loadingClientes}
        loadingProveedores={loadingProveedores}
        canFiltrar={canFiltrar}
        canProcesar={canProcesar}
        onChangeEmpresa={handleChangeEmpresa}
        onChangePagador={handleChangePagador}
        onChangeProveedor={handleChangeProveedor}
        onChangeComprobante={setComprobanteFilter}
        onFiltrar={handleFiltrar}
        onProcesar={handleProcesar}
      />

      <PagoMasivoTable
        data={filteredData}
        isFetching={loadingPagos}
        selected={selected}
        onChangeSelected={setSelected}
        page={page}
        size={size}
        onChangePage={setPage}
        onChangeSize={setSize}
      />

      <PagoMasivoConfirmModal
        open={openConfirm}
        onClose={() => setOpenConfirm(false)}
        comprobantes={selected}
        pagadorId={appliedFilter?.pagadorId ?? filter.pagadorId}
        libreria={pagadorLibreria}
        isLoading={procesarMutation.isPending}
        onConfirm={handleConfirm}
      />
    </div>
  );
};
