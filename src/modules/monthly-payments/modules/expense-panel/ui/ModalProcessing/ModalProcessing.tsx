"use client";

import { CircularProgress } from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ProcessingPhase } from "modules/monthly-payments/hooks/useProcessPayments";

interface Props {
  open: boolean;
  phase: ProcessingPhase;
  percent: number;
  processed: number;
  notProcessed: number;
  totalRecords: number; // X: total de elementos PKS sumado en todas las filas
  sentToProcess: number; // Y: PKS que superaron la validación de saldo y se enviaron
  onClose: () => void;
}

export const ModalProcessing = ({
  open,
  phase,
  percent,
  processed,
  notProcessed,
  totalRecords,
  sentToProcess,
  onClose,
}: Props) => {
  const isProcessing = phase === "processing";

  return (
    <CustomModal open={open} onClose={onClose} width="480px">
      <div className="px-8 pt-10 pb-8 flex flex-col items-center text-center">
        {isProcessing ? (
          <>
            <CircularProgress size={56} sx={{ color: "#1164E7" }} />
            <h2 className="text-blue-400 text-xl font-semibold mt-6 mb-2">
              Procesando
            </h2>
            <p className="text-gray-50 text-sm mb-6 leading-relaxed">
              Estamos procesando la carga masiva de operaciones.
              <br />
              Por favor espere un momento.
            </p>

            {/* Barra de progreso */}
            <div className="w-full">
              <div className="w-full h-2 rounded-full bg-[#E7E9EB] overflow-hidden">
                <div
                  className="h-full bg-blue-200 transition-all duration-200"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="text-blue-300 text-sm font-semibold mt-2">
                {percent}%
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-14 h-14 rounded-full bg-[#EDFBF0] flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
                <polyline
                  points="6,17 13,24 26,10"
                  stroke="#217346"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-blue-400 text-xl font-semibold mt-6 mb-2">
              Proceso completado
            </h2>
            <p className="text-gray-50 text-sm mb-6">
              La carga masiva de operaciones finalizo correctamente, 
              de la carga de {totalRecords} registros, se enviaron:  
               {sentToProcess} registros a procesar:
            </p>

            <div className="w-full border-t border-[#E7E9EB] pt-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-350 text-sm">
                  Registros procesados
                </span>
                <span className="text-[#217346] text-lg font-bold">
                  {processed}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-350 text-sm">
                  Registros no procesados
                </span>
                <span className="text-[#CC1818] text-lg font-bold">
                  {notProcessed}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-white-blue h-[44px] w-full mt-7"
              onClick={onClose}
            >
              Cerrar
            </button>
          </>
        )}
      </div>
    </CustomModal>
  );
};
