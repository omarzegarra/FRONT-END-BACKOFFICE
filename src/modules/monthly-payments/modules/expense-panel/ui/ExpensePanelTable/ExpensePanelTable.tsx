"use client";

import { TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { LocalPagination } from "@ui/Atoms/LocalPagination/LocalPagination";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import {
  EXPENSE_PANEL_TRX_COLUMNS,
  PAGE_SIZE_OPTIONS,
} from "modules/monthly-payments/const";
import {
  ICellValue,
  IExpensePanelRow,
} from "modules/monthly-payments/interface/monthly-payments-ui.interface";
import { useExpensePanelTable } from "./useExpensePanelTable";
import { ModalObservations } from "../ModalObservations/ModalObservations";

interface Props {
  onProcess: () => void;
  onClearRequest: () => void;
}

/*
 * Con table-layout:fixed (ya viene del CustomTableContainer),
 * el ancho de cada columna lo define el <th> de la cabecera.
 * La celda de datos hereda ese ancho y corta con ellipsis si se desborda.
 */

// ── Anchos explícitos por columna (px). Suma ≈ 1810px ──
const W = {
  fondo:      55,
  nombre:    260,
  fecha:      95,
  moneda:     50,
  banco:      50,
  trx:        90,   // cada columna TRX
  saldoBco:   95,
  saldoFin:   90,
  obs:       130,
} as const;

// ── Estilos base reutilizables ──
const TH = "!text-blue-400 !font-semibold !text-xs !py-3 !px-3";

// Cabecera fija (sticky): se queda arriba al hacer scroll vertical.
// El CustomTableContainer ya tiene overflow:auto + alto fijo, así que sticky funciona.
const STICKY = { position: "sticky" as const, top: 0, zIndex: 3 };

// Cabecera: contenido completo, wrap entre palabras si no cabe en una línea
const thSx = (align: string, width: number) => ({
  textAlign: align,
  width,
  whiteSpace: "normal" as const,
  overflow: "visible",
  wordBreak: "keep-all" as const,
  overflowWrap: "normal" as const,
  ...STICKY,
  backgroundColor: "#EBF7FF", // skyblue-800: mismo fondo que el resto de la cabecera
});

// Dato: contenido completo visible, wrap natural entre palabras, nunca corta una palabra
const tdSx = (align: string) => ({
  textAlign: align,
  whiteSpace: "normal" as const,
  overflow: "visible",
  wordBreak: "keep-all" as const,
  overflowWrap: "normal" as const,
});

const TD = "!py-2 !px-3 text-xs !text-gray-350";


const TrxCell = ({ data }: { data: ICellValue }) => (
  <CustomTableCell
    className={`!py-2 !px-3 text-xs ${data.isRed ? "!text-[#CC1818] font-semibold" : "!text-gray-350"}`}
    sx={tdSx("right")}
  >
    {data.value || "-"}
  </CustomTableCell>
);

export const ExpensePanelTable = ({ onProcess, onClearRequest }: Props) => {
  const {
    pagedRows,
    page,
    size,
    totalPages,
    totalRecords,
    rangeInfo,
    setPage,
    changeSize,
    clearRows,
    obsRow,
    openObservations,
    closeObservations,
  } = useExpensePanelTable();

  const colSpan = 5 + EXPENSE_PANEL_TRX_COLUMNS.length + 3;

  return (
    <div className="bg-white w-full rounded-xl overflow-hidden
     [&_.MuiTableContainer-root]:!max-h-[600px]
     [&_.MuiTableContainer-root]:!h-auto">
      <CustomTableContainer data={pagedRows} classNameTable="!min-w-[1810px]">
        {/* ─── CABECERAS: definen el ancho de cada columna ─── */}
        <CustomTableHead>
          <TableRow>
            <CustomTableCell className={TH} sx={thSx("center", W.fondo)}>Fondo</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.nombre)}>Nombre del Fondo</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.fecha)}>Fecha Cierre</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.moneda)}>Mon</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.banco)}>Bco</CustomTableCell>
            {EXPENSE_PANEL_TRX_COLUMNS.map((c) => (
              <CustomTableCell key={c.key as string} className={TH} sx={thSx("center", W.trx)}>
                {c.label}
              </CustomTableCell>
            ))}
            <CustomTableCell className={TH} sx={thSx("center", W.saldoBco)}>Saldo Banco</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.saldoFin)}>Saldo Final</CustomTableCell>
            <CustomTableCell className={TH} sx={thSx("center", W.obs)}>Observaciones</CustomTableCell>
          </TableRow>
        </CustomTableHead>

        {/* ─── DATOS ─── */}
        <CustomTableBody>
          {pagedRows.length === 0 ? (
            <TableRow>
              <CustomTableCell colSpan={colSpan} className="!text-center !text-gray-50 !py-8 text-sm">
                No hay registros cargados.
              </CustomTableCell>
            </TableRow>
          ) : (
            pagedRows.map((row: IExpensePanelRow) => (
              <TableRow key={row.id} className="hover:bg-skyblue-250">
                <CustomTableCell className={TD} sx={tdSx("center")}>
                  {row.codFondo}
                </CustomTableCell>
                <CustomTableCell className={TD} sx={tdSx("left")}>
                  {row.nombreFondo}
                </CustomTableCell>
                <CustomTableCell
                  className={`!py-2 !px-3 text-xs ${row.fechaCierreIsRed ? "!text-[#CC1818] font-semibold" : "!text-gray-350"}`}
                  sx={tdSx("center")}
                >
                  {row.fechaCierre}
                </CustomTableCell>
                <CustomTableCell className={TD} sx={tdSx("center")}>
                  {row.codMoneda}
                </CustomTableCell>
                <CustomTableCell className={TD} sx={tdSx("center")}>
                  {row.bancoCargo}
                </CustomTableCell>

                {EXPENSE_PANEL_TRX_COLUMNS.map((c) => (
                  <TrxCell key={c.key as string} data={row[c.key] as ICellValue} />
                ))}

                <CustomTableCell
                  className={`!py-2 !px-3 text-xs ${row.saldoBanco.isRed ? "!text-[#CC1818] font-semibold" : "!text-gray-350"}`}
                  sx={tdSx("right")}
                >
                 {row.saldoBanco.value
                  ? Number(row.saldoBanco.value).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : "-"}
                </CustomTableCell>
                <CustomTableCell
                  className={`!py-2 !px-3 text-xs ${row.saldoFinalIsRed ? "!text-[#CC1818] font-semibold" : "!text-gray-350"}`}
                  sx={tdSx("right")}
                >
                 {row.saldoFinal.value
                  ? Number(row.saldoFinal.value).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : "-"}
                </CustomTableCell>
                <CustomTableCell className="!py-2 !px-3 text-xs" sx={tdSx("center")}>
                  {row.hasObservations ? (
                    <button
                      type="button"
                      className="text-blue-200 underline text-xs font-medium hover:text-blue-300"
                      onClick={() => openObservations(row)}
                    >
                      Con Observaciones
                    </button>
                  ) : (
                    <span className="text-[#217346] text-xs font-medium">
                      Sin Observaciones
                    </span>
                  )}
                </CustomTableCell>
              </TableRow>
            ))
          )}
        </CustomTableBody>
      </CustomTableContainer>

      {/* Footer */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-[#E7E9EB]">
        <div className="flex items-center gap-4 flex-wrap">
          {totalPages > 1 && (
            <LocalPagination
              currentPage={page}
              totalPages={totalPages}
              onPagination={setPage}
            />
          )}
          <div className="flex items-center gap-2 text-sm text-gray-50">
            <span>Filas:</span>
           <select
            className="border border-blue-400 rounded-[10px] px-3 h-[40px] text-sm text-gray-350 outline-none bg-white cursor-pointer"
            value={String(size)}
            onChange={(e) => changeSize(e.target.value)}
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          </div>
          <span className="text-sm text-gray-50">
            Mostrando {rangeInfo.from}-{rangeInfo.to} de {totalRecords}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="btn btn-danger h-[44px] min-w-[140px] flex items-center justify-center gap-2"
            onClick={onClearRequest}
            disabled={totalRecords === 0}
          >
            Borrar Carga
          </button>
          <button
            type="button"
            className="btn btn-success h-[44px] min-w-[130px] flex items-center justify-center gap-2"
            onClick={onProcess}
            disabled={totalRecords === 0}
          >
            Procesar
          </button>
        </div>
      </div>

      <ModalObservations
        open={!!obsRow}
        onClose={closeObservations}
        row={obsRow}
      />
    </div>
  );
};
