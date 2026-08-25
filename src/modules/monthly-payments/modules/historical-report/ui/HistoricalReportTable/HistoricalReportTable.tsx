"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { LocalPagination } from "@ui/Atoms/LocalPagination/LocalPagination";
import { HISTORICAL_REPORT_COLUMNS, PAGE_SIZE_OPTIONS } from "modules/monthly-payments/const";
import { useHistoricalReportStore } from "modules/monthly-payments/store/useHistoricalReportStore";
import { useHistoricalReportData } from "modules/monthly-payments/hooks/useHistoricalReportData";
import { IHistoricalReportRow } from "modules/monthly-payments/interface/monthly-payments-ui.interface";

export const HistoricalReportTable = () => {
  const router = useRouter();
  const page = useHistoricalReportStore((s) => s.page);
  const setPage = useHistoricalReportStore((s) => s.setPage);
  const size = useHistoricalReportStore((s) => s.size);
  const setSize = useHistoricalReportStore((s) => s.setSize);

  const { rows, totalPages, totalRecords } = useHistoricalReportData();

  // Totalizados de los registros mostrados en la tabla (página actual).
  const totals = useMemo(() => {
    const procesados = rows.filter((r) => r.isProcessed).length;
    const noProcesados = rows.length - procesados;
    return { procesados, noProcesados };
  }, [rows]);

  const colSpan = HISTORICAL_REPORT_COLUMNS.length;

  const cellAlign = (align: string) =>
    align === "right" ? "right" : align === "center" ? "center" : "left";

  return (
     <div className="bg-white w-full rounded-xl overflow-hidden [&_.MuiTableContainer-root]:!max-h-[600px] [&_.MuiTableContainer-root]:!h-auto">
      {/* Barra de totalizados */}
      <div className="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-[#E7E9EB]">
        <span className="text-blue-400 font-semibold text-sm">Resumen:</span>
        <span className="inline-flex items-center gap-2 bg-[#EDFBF0] text-[#217346] text-sm font-medium px-3 py-1.5 rounded-full">
          Procesados: {totals.procesados}
        </span>
        <span className="inline-flex items-center gap-2 bg-[#FDECEC] text-[#CC1818] text-sm font-medium px-3 py-1.5 rounded-full">
          No procesados: {totals.noProcesados}
        </span>
        <span className="inline-flex items-center gap-2 bg-skyblue-800 text-blue-300 text-sm font-medium px-3 py-1.5 rounded-full">
          Total en página: {rows.length}
        </span>
      </div>

      <CustomTableContainer data={rows} classNameTable="!min-w-[1000px]">
        <CustomTableHead>
          <TableRow>
            {HISTORICAL_REPORT_COLUMNS.map((c) => (
              <CustomTableCell
                key={c.key}
                className="!text-blue-400 !font-semibold !text-xs !py-3 !px-3"
                sx={{ textAlign: cellAlign(c.align),
                   position: "sticky",
                  top: 0,
                  zIndex: 3,
                  backgroundColor: "#EBF7FF"
                 }}
              >
                {c.label}
              </CustomTableCell>
            ))}
          </TableRow>
        </CustomTableHead>

        <CustomTableBody>
          {rows.length === 0 ? (
            <TableRow>
              <CustomTableCell
                colSpan={colSpan}
                className="!text-center !text-gray-50 !py-8 text-sm"
              >
                No se encontraron registros.
              </CustomTableCell>
            </TableRow>
          ) : (
            rows.map((row: IHistoricalReportRow) => (
              <TableRow key={row.id} className="hover:bg-skyblue-250">
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "center" }}>
                  {row.fondo}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350">
                  {row.nombreFondo}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "center" }}>
                  {row.trx}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "center" }}>
                  {row.banco}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "center" }}>
                  {row.moneda}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs" sx={{ textAlign: "center" }}>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${
                      row.isProcessed
                        ? "bg-[#EDFBF0] text-[#217346]"
                        : "bg-[#FDECEC] text-[#CC1818]"
                    }`}
                  >
                    {row.estado}
                  </span>
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350">
                  {row.motivo || "-"}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "right" }}>
                  {row.monto}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "right" }}>
                  {row.saldoBanco}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "right" }}>
                  {row.provisionActual}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs !text-gray-350" sx={{ textAlign: "center" }}>
                  {row.fechaProceso || "-"}
                </CustomTableCell>
              </TableRow>
            ))
          )}
        </CustomTableBody>
      </CustomTableContainer>

      {/* Footer: paginación + Regresar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-[#E7E9EB]">
        <div className="flex items-center gap-4 flex-wrap">
          {totalPages > 1 && (
            <LocalPagination
              currentPage={page}
              totalPages={totalPages}
              onPagination={setPage}
            />
          )}
          <span className="text-sm text-gray-50">
            Total de registros: {totalRecords}
          </span>
            <div className="flex items-center gap-2 text-sm text-gray-50">
            <span>Filas:</span>
            <select
              className="border border-blue-400 rounded-[10px] px-3 h-[40px] text-sm text-gray-350 outline-none bg-white cursor-pointer"
              value={String(size)}
              onChange={(e) => setSize(Number(e.target.value))}
            >
              {PAGE_SIZE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-white-blue h-[44px] min-w-[140px]"
          onClick={() => router.back()}
        >
          Regresar
        </button>
      </div>
    </div>
  );
};
