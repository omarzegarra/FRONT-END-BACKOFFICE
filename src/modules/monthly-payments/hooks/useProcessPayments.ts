import { useState, useCallback } from "react";
import { procesarPagosPasivosService } from "../service/monthly-payments.service";
import {
  ICellValue,
  IExpensePanelRow,
} from "../interface/monthly-payments-ui.interface";
import { EXPENSE_PANEL_TRX_COLUMNS } from "../const";

export type ProcessingPhase = "idle" | "processing" | "done";

interface ProcessingState {
  phase: ProcessingPhase;
  percent: number;
  processed: number; // A: suma de cantidad_procesado
  notProcessed: number; // B: suma de cantidad_no_procesado
  totalPks: number; // X: total de elementos PKS sumado en todas las filas
  sentPks: number; // Y: PKS que superaron la validación de saldo y se enviaron
}

const INITIAL: ProcessingState = {
  phase: "idle",
  percent: 0,
  processed: 0,
  notProcessed: 0,
  totalPks: 0,
  sentPks: 0,
};

// Convierte el value de una celda ("3,204.49") a número. NaN -> 0.
const toNumber = (value: string): number => {
  const n = Number((value ?? "").replace(/,/g, ""));
  return Number.isNaN(n) ? 0 : n;
};

// Montos válidos de la fila: celdas de las 11 columnas TRX, en orden
// izquierda -> derecha, que NO están en rojo (las "A|") y tienen valor.
// Los pks del API mantienen relación 1:1 y el mismo orden con estos montos.
const getValidAmounts = (row: IExpensePanelRow): number[] => {
  const amounts: number[] = [];
  for (const col of EXPENSE_PANEL_TRX_COLUMNS) {
    const cell = row[col.key] as ICellValue;
    if (cell && !cell.isRed && cell.value !== "") {
      amounts.push(toNumber(cell.value));
    }
  }
  return amounts;
};

// Validación de saldo: simula el consumo del saldoBanco en orden.
// - Si saldo - monto >= 0: el pk se mantiene y el saldo se actualiza.
// - Si saldo - monto < 0: ese pk se excluye y se corta (los siguientes
//   ya no tienen cobertura, no se envían).
export const computeValidPks = (row: IExpensePanelRow): number[] => {
  const amounts = getValidAmounts(row);
  const pairs = Math.min(amounts.length, row.pks.length);

  let saldo = toNumber(row.saldoBanco?.value ?? "");
  const validPks: number[] = [];

  for (let i = 0; i < pairs; i++) {
    const resto = saldo - amounts[i];
    if (resto >= 0) {
      validPks.push(row.pks[i]);
      saldo = resto;
    } else {
      break;
    }
  }
  return validPks;
};

export const useProcessPayments = () => {
  const [state, setState] = useState<ProcessingState>(INITIAL);

  // Candidata a proceso: tiene pks con datos y su fecha de cierre NO está en
  // rojo (si está en rojo, ni se analizan sus PKS). Las observaciones no importan.
  const isCandidate = (r: IExpensePanelRow) =>
    Array.isArray(r.pks) && r.pks.length > 0 && !r.fechaCierreIsRed;

  // Procesa una llamada a Api 4 por cada fila cuyo set de PKS validados
  // por saldo no quede vacío. Los resultados se acumulan.
  const start = useCallback(async (rows: IExpensePanelRow[]) => {
    // X: total de elementos PKS de TODAS las filas de la tabla.
    const totalPks = rows.reduce((acc, r) => acc + (r.pks?.length ?? 0), 0);

    // Validación de saldo sobre las candidatas; solo se envían filas
    // con al menos un PKS con cobertura.
    const toSend = rows
      .filter(isCandidate)
      .map((row) => ({ row, validPks: computeValidPks(row) }))
      .filter((item) => item.validPks.length > 0);

    // Y: PKS que realmente se enviarán tras la validación.
    const sentPks = toSend.reduce((acc, i) => acc + i.validPks.length, 0);

    if (toSend.length === 0) {
      setState({
        phase: "done",
        percent: 100,
        processed: 0,
        notProcessed: 0,
        totalPks,
        sentPks: 0,
      });
      return;
    }

    setState({
      phase: "processing",
      percent: 0,
      processed: 0,
      notProcessed: 0,
      totalPks,
      sentPks,
    });

    let processed = 0;
    let notProcessed = 0;

    for (let i = 0; i < toSend.length; i++) {
      const { validPks } = toSend[i];
      try {
        const response = await procesarPagosPasivosService({ trx: validPks });
        processed += response.data?.cantidad_procesado ?? 0;
        notProcessed += response.data?.cantidad_no_procesado ?? 0;
      } catch {
        // Si la llamada falla, esos PKS cuentan como no procesados.
        notProcessed += validPks.length;
      }

      const percent = Math.round(((i + 1) / toSend.length) * 100);
      setState({
        phase: "processing",
        percent,
        processed,
        notProcessed,
        totalPks,
        sentPks,
      });
    }

    setState({
      phase: "done",
      percent: 100,
      processed,
      notProcessed,
      totalPks,
      sentPks,
    });
  }, []);

  const reset = useCallback(() => setState(INITIAL), []);

  // Cantidad de registros (filas) que se enviarán: candidatas con al menos
  // un PKS que supere la validación de saldo.
  const countProcessable = (rows: IExpensePanelRow[]) =>
    rows.filter((r) => isCandidate(r) && computeValidPks(r).length > 0).length;

  return {
    ...state,
    start,
    reset,
    countProcessable,
  };
};
