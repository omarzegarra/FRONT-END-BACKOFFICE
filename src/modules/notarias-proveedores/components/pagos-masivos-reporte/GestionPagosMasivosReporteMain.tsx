"use client";

import { useState } from "react";
import * as XLSX from "xlsx";
import { ReporteFilterBox } from "./filterbox/ReporteFilterBox";
import { ReporteTable } from "./table/ReporteTable";
import { ReporteDetailModal } from "./detail/ReporteDetailModal";
import { usePagosMasivosReporte } from "modules/notarias-proveedores/hooks/usePagosMasivosReporte";
import { IPagoMasivoReporteItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

const exportToExcel = (data: IPagoMasivoReporteItem[]) => {
  const rows = data.map((item) => ({
    ID: item.id ?? "",
    ID_SOL: item.idSolicitud ?? "",
    FECHA: item.fechaReg ?? "",
    DESC_EMPRESA: item.descEmpresa ?? "",
    DESC_PAGADOR: item.descPagador ?? "",
    PROVEEDOR: item.descProveedor ?? "",
    RUC: item.ruc ?? "",
    CUENTA_ABONO: item.cuentaAbono ?? "",
    CCI_ABONO: item.cciAbono ?? "",
    MONEDA: item.moneda ?? "",
    TOTAL: item.total ?? "",
    TIPO_PAGO: item.tipoPago ?? "",
    COMPROBANTE: item.comprobante ?? "",
    DESCRIPCION: item.descripcion ?? "",
    TOTAL_DETALLE: item.totalDetalle ?? "",
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  ws["!cols"] = [
    { wpx: 50 }, { wpx: 50 }, { wpx: 100 }, { wpx: 200 }, { wpx: 200 },
    { wpx: 200 }, { wpx: 110 }, { wpx: 130 }, { wpx: 140 }, { wpx: 60 },
    { wpx: 80 }, { wpx: 100 }, { wpx: 120 }, { wpx: 200 }, { wpx: 100 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Pagos Masivos");
  XLSX.writeFile(wb, `Pagos_Masivos_${new Date().toISOString().split("T")[0]}.xlsx`);
};

export const GestionPagosMasivosReporteMain = () => {
  const {
    filter,
    clientes,
    proveedores,
    loadingClientes,
    loadingProveedores,
    handleChangeEmpresa,
    handleChangePagador,
    handleChangeProveedor,
    handleChangeFechaInicio,
    handleChangeFechaFin,
    handleFiltrar,
    canFiltrar,
    data,
    loadingReporte,
    page,
    setPage,
    size,
    setSize,
  } = usePagosMasivosReporte();

  const [selectedRow, setSelectedRow] = useState<IPagoMasivoReporteItem | null>(null);

  return (
    <div className="w-full min-h-dvh space-y-4 p-4">
      <ReporteFilterBox
        filter={filter}
        clientes={clientes}
        proveedores={proveedores}
        loadingClientes={loadingClientes}
        loadingProveedores={loadingProveedores}
        canFiltrar={canFiltrar}
        hasData={data.length > 0}
        onChangeEmpresa={handleChangeEmpresa}
        onChangePagador={handleChangePagador}
        onChangeProveedor={handleChangeProveedor}
        onChangeFechaInicio={handleChangeFechaInicio}
        onChangeFechaFin={handleChangeFechaFin}
        onFiltrar={handleFiltrar}
        onExportExcel={() => exportToExcel(data)}
      />

      <ReporteTable
        data={data}
        isFetching={loadingReporte}
        page={page}
        size={size}
        onChangePage={setPage}
        onChangeSize={setSize}
        onOpenDetail={setSelectedRow}
      />

      <ReporteDetailModal
        row={selectedRow}
        onClose={() => setSelectedRow(null)}
      />
    </div>
  );
};
