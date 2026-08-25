"use client";

import { Dialog, CircularProgress } from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isConfirming: boolean;
  title?: string;
  message?: string;
}

export const ConfirmAprobacionModal = ({
  open,
  onClose,
  onConfirm,
  isConfirming,
  title = "Confirmación",
  message = "¿Está seguro de confirmar la aprobación?",
}: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { borderRadius: "16px", maxWidth: "480px", width: "100%" } }}
    >
      <div className="p-6">
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full border border-[#14205B] flex items-center justify-center text-[#14205B] hover:bg-gray-50"
            aria-label="cerrar"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col items-center text-center pb-4">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 4H40L52 16V40L40 52H16L4 40V16L16 4Z"
              stroke="#EC0000"
              strokeWidth="3"
              strokeLinejoin="round"
              fill="none"
            />
            <line x1="28" y1="18" x2="28" y2="32" stroke="#EC0000" strokeWidth="3" strokeLinecap="round" />
            <circle cx="28" cy="40" r="2" fill="#EC0000" />
          </svg>

          <h2 className="text-[#14205B] font-bold text-xl mt-4">{title}</h2>
          <p className="text-gray-600 text-sm mt-2">{message}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isConfirming}
            className="px-6 py-2.5 rounded-lg border border-[#1164E7] text-[#1164E7] text-sm font-medium hover:bg-blue-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isConfirming}
            className="px-6 py-2.5 rounded-lg bg-[#1164E7] text-white text-sm font-medium hover:bg-blue-700 flex items-center justify-center disabled:opacity-60"
          >
            {isConfirming ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Confirmar"}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
