import { cn } from "@global/utils/mergeClasses";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { getBatchDetails } from "../../services/asset-management.service";
import { downloadErrorExcel } from "./downloadErrorExcel";

type BatchStatus = "PENDING" | "PROCESSING" | "SUCCESS" | "FAILED" | "PARTIAL_SUCCESS";

type BatchResult = {
  status: BatchStatus;
  totalRows?: number;
  processedCount?: number;
  successCount: number;
  errorCount: number;
  errorReportUrl?: string;
};

const TERMINAL: BatchStatus[] = ["SUCCESS", "FAILED", "PARTIAL_SUCCESS"];

type Props = {
  open: boolean;
  onClose: () => void;
  batchId: number | null;
  fetchResult: (batchId: number) => Promise<{ data: BatchResult }>;
  pollMs?: number;
};

export const ModalMassiveProgress: React.FC<Props> = ({
  open,
  onClose,
  batchId,
  fetchResult,
  pollMs = 3000,
}) => {
  const [result, setResult] = useState<BatchResult | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isTerminal = useMemo(
    () => (result ? TERMINAL.includes(result.status) : false),
    [result]
  );

  const percent = useMemo(() => {
    if (!result) return 0;
    if (TERMINAL.includes(result.status)) return 100;

    const { totalRows, processedCount, successCount, errorCount } = result;

    if (typeof totalRows === "number" && totalRows > 0) {
      const processed =
        typeof processedCount === "number"
          ? processedCount
          : (successCount ?? 0) + (errorCount ?? 0);

      const p = Math.round((processed / totalRows) * 100);
      return Math.min(100, Math.max(0, p));
    }

    return undefined;
  }, [result]);

  useEffect(() => {
    if (!open || !batchId) return;

    const tick = async () => {
      try {
        const res = await fetchResult(batchId);
        setResult(res.data);
        if (TERMINAL.includes(res.data.status)) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
        }
      } catch (e) {
        console.error("Error fetching batch result", e);
      }
    };

    tick();
    timerRef.current = setInterval(tick, pollMs);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open, batchId, fetchResult, pollMs]);

  if (!open) return null;

  function downloadErrorCSV(errors: any[], batchId: number) {
    const header = ["Fila", "Mensaje de error"];
    const rows = errors.map(e => [e.rowNumber, e.errorMessage]);

    const csvContent =
      [header, ...rows]
        .map(r => r.map(val => `"${val}"`).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `errores_batch_${batchId}.csv`;
    link.click();
  }

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Carga Masiva</h2>
          <p className="text-xs text-gray-500">
            {batchId ? `Proceso ${batchId}` : "Preparando…"}
          </p>
        </div>

        <div className="mb-2 text-sm text-gray-700">
          {result?.status === "PENDING" && "En cola para procesar…"}
          {result?.status === "PROCESSING" && "Procesando…"}
          {result?.status === "SUCCESS" && "Completado correctamente."}
          {result?.status === "FAILED" && "El proceso falló."}
          {result?.status === "PARTIAL_SUCCESS" && "Completado con errores."}
          {!result && "Consultando estado…"}
        </div>

        <div className="mb-3">
          {percent === undefined ? (
            <div className="w-full h-3 bg-gray-200 rounded overflow-hidden">
              <div className="h-3 w-1/3 bg-blue-500 animate-[indeterminate_1.1s_infinite]" />
            </div>
          ) : (
            <div className="w-full h-3 bg-gray-200 rounded overflow-hidden">
              <div
                className={cn(
                  "h-3 transition-all duration-300",
                  result?.status === "SUCCESS" && "bg-green-600",
                  result?.status === "FAILED" && "bg-red-600",
                  result?.status === "PARTIAL_SUCCESS" && "bg-yellow-500",
                  (result?.status === "PENDING" ||
                    result?.status === "PROCESSING") &&
                    "bg-blue-600"
                )}
                style={{ width: `${percent}%` }}
              />
            </div>
          )}

          <style>{`
            @keyframes indeterminate {
              0%   { transform: translateX(-100%); }
              50%  { transform: translateX(20%); }
              100% { transform: translateX(120%); }
            }
            .animate-\\[indeterminate_1\\.1s_infinite\\] {
              animation: indeterminate 1.1s infinite linear;
            }
          `}</style>

          <div className="mt-2 text-xs text-gray-600">
            {percent === undefined
              ? "Calculando progreso…"
              : `${percent}%${
                  result?.totalRows != null && result?.processedCount != null
                    ? ` (${result.processedCount}/${result.totalRows})`
                    : ""
                }`}
          </div>
        </div>

        {isTerminal && result && (
          <div className="mb-4 rounded border p-3 text-sm">
            <div className="flex items-center justify-between gap-3 text-gray-900">
              <span>
                <b>Éxitos:</b> {result.successCount} 
                <br/>
                <b>Errores:</b> {result.errorCount}
              </span>

              {isTerminal && result?.errorCount > 0 && (
                <button
                  type="button"
                  onClick={async () => {
                    const res = await getBatchDetails(batchId);
                    downloadErrorExcel(res.data, batchId);
                  }}
                  className="rounded-md border border-gray-300 px-3 py-1 hover:bg-blue-200 text-black"
                >
                  Descargar errores
                </button>
              )}
            </div>
          </div>
        )}
        
        <div className="mt-2 flex items-center justify-end gap-2">
          {!isTerminal && (
            <button
              type="button"
              className='w-full lg:w-[200px] h-12 btn-white-blue'
              onClick={onClose}
              title="Puedes ocultar mientras procesa."
            >
              Ocultar
            </button>
          )}
          {isTerminal && (
            <button
              type="button"
              className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              onClick={onClose}
            >
              Cerrar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};