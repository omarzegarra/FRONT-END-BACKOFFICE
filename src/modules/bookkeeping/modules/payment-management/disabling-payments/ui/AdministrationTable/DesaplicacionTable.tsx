import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { useDesaplicacionTable } from "./useDesaplicacionTable";
import { FacturaDesaplicacion } from "../../services/desaplicacion.service";
import { IconButton, Tooltip } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

const amountFormatter = new Intl.NumberFormat("es-PE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = (amount: number, currencyLabel?: string) => {
  const prefix = currencyLabel === "Dolares" ? "$/" : "S/";
  return `${prefix}${amountFormatter.format(amount ?? 0)}`;
};

const formatMultiLineList = (value?: string | null) => {
  if (!value) {
    return ["-"];
  }
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const summarizeList = (value?: string | null, maxVisible = 2) => {
  const items = formatMultiLineList(value);
  if (items.length <= maxVisible) {
    return items;
  }
  return [...items.slice(0, maxVisible), `+${items.length - maxVisible} mas`];
};

export const DesaplicacionTable = () => {
  const {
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
  } = useDesaplicacionTable();

  const columns: AdaptiveDataTableColumn<FacturaDesaplicacion>[] = [
    {
      key: "numeroOperacion",
      label: "N° Operación",
      align: "left",
      minWidth: 210,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-[#14205B]">{row.numeroOperacion || "-"}</span>
          <span className="text-xs text-[#5F7190]">Abono {row.idRegistroPago || "-"}</span>
        </div>
      ),
    },
    {
      key: "clientesOperacion",
      label: "Clientes",
      align: "left",
      minWidth: 260,
      render: (row) => (
        <div className="flex flex-col">
          <div className="font-semibold leading-5 text-[#14205B]">
            {summarizeList(
              row.totalClientesRelacionados && row.totalClientesRelacionados > 1
                ? row.clientesPagoRelacionados
                : row.nombreCliente || row.clientesPagoRelacionados || "-",
              2
            ).map((cliente) => (
              <div key={cliente}>{cliente}</div>
            ))}
          </div>
          <span className="text-xs text-[#5F7190]">
            {row.totalClientesRelacionados ?? 0} cliente(s) relacionado(s)
          </span>
        </div>
      ),
    },
    {
      key: "facturasRelacionadas",
      label: "Facturas relacionadas",
      align: "left",
      minWidth: 300,
      render: (row) => (
        <div className="flex flex-col">
          <div className="leading-5 text-[#23314D]">
            {summarizeList(row.facturasRelacionadas || row.factura, 2).map((factura) => (
              <div key={factura}>{factura}</div>
            ))}
          </div>
          <span className="text-xs text-[#5F7190]">
            {row.totalFacturasRelacionadas ?? 0} factura(s)
          </span>
        </div>
      ),
    },
    {
      key: "fideicomiso",
      label: "Fideicomiso",
      align: "left",
      minWidth: 220,
      render: (row) => (
        <div className="flex flex-col">
          <span>{row.nombreFideicomiso || "-"}</span>
          <span className="text-xs text-[#5F7190]">
            {row.libreria === "MULTIPLE" ? "Varias librerias" : row.libreria || "-"}
          </span>
        </div>
      ),
    },
    {
      key: "fechaAplicacion",
      label: "Fecha aplicada",
      align: "center",
      minWidth: 120,
      render: (row) => row.fechaAplicacion || "-",
    },
    {
      key: "importeOperacion",
      label: "Importe operación",
      align: "right",
      minWidth: 140,
      render: (row) => formatCurrency(row.importeOperacion, row.monedaOperacion ?? row.moneda),
    },
    {
      key: "importePagado",
      label: "Importe aplicado",
      align: "right",
      minWidth: 140,
      render: (row) => formatCurrency(row.importePagado, row.moneda),
    },
    {
      key: "saldoPendiente",
      label: "Saldo operación",
      align: "right",
      minWidth: 140,
      render: (row) => formatCurrency(row.saldoPendiente, row.moneda),
    },
    {
      key: "estadoPago",
      label: "Estado",
      align: "center",
      minWidth: 130,
      render: (row) => (
        <span
          className={`inline-flex min-w-[108px] items-center justify-center rounded-full px-3 py-2 text-xs font-semibold ${row.tienePagoRelacionado ? "bg-[#E8F7EE] text-[#118A4A]" : "bg-[#FFF4D8] text-[#C88900]"
            }`}
        >
          {row.estadoPago}
        </span>
      ),
    },
    {
      key: "accion",
      label: "Acción",
      align: "center",
      minWidth: 100,
      render: (row) => (
        <Tooltip title="Gestionar desaplicacion">
          <IconButton size="small" onClick={() => handleOpenDetail(row)}>
            {/* <VisibilityOutlinedIcon fontSize="small" sx={{ color: "#2C6CB4" }} /> */}
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <section className="rounded-[18px] border border-[#C9DCF6] bg-[#F1F7FF] p-4 shadow-[0_10px_30px_rgba(17,100,231,0.05)]">
        <div className="mb-4 flex flex-col gap-3 rounded-[14px] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#14205B]">Operaciones a desaplicar</h2>
            <p className="text-sm text-[#5F7190]">
              La ejecución se trabaja por operación aplicada. Ingresa al detalle para seleccionar las facturas aplicadas que deseas desaplicar.
            </p>
          </div>
          {selectedRows.length > 0 ? (
            <div className="flex flex-col gap-4 rounded-[16px] border border-[#E7EEF9] bg-white lg:flex-row lg:items-center lg:justify-between">
              <CustomButton
                type="button"
                variant="primary"
                sizes="md"
                className="w-full sm:w-[240px]"
                onClick={handleOpenExecuteWorkspace}
              >
                Gestionar desaplicación
              </CustomButton>
            </div>
          ) : null}
        </div>

        <AdaptiveDataTable
          data={dataTable}
          columns={columns}
          rowKey={(row) => String(row.idRegistroPago ?? row.referenciaDocumento)}
          loading={isFetching}
          emptyTitle="Sin operaciones"
          emptyDescription="No hay resultados para los filtros enviados."
          classNameTable="min-w-[1560px]"
          maxHeight={520}
          autoHeightThreshold={8}
          stickyHeader
          selection={{
            selectedRowKeys: Array.from(selectedIds).map(String),
            onToggleRow: (row, checked) => toggleRow(row, checked),
            onToggleAll: (checked) => toggleAll(checked),
            canSelectRow: (row) => row.tienePagoRelacionado && Boolean(row.idRegistroPago),
            rowLabel: (row) => `Seleccionar operacion ${row.numeroOperacion || row.factura}`,
            selectAllLabel: "Seleccionar todas las operaciones con pago relacionado",
          }}
          footer={
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <TotalElementSelect totalElement={totalItems} size={size} setUrlParams={setUrlParams} 
                // options={[20, 50, 100, 200]} 
              />
              <PaginationTable totalPages={Math.max(totalPages, 1)} pageParams={page} setUrlParams={setUrlParams} />
            </div>
          }
        />
      </section>
    </div>
  );
};