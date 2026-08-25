import { useEffect, useState } from "react";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CancelCircleIcon } from "@global/icons";
import { toast } from "react-toastify";

interface Props {
  open: boolean;
  count: number;
  isPending?: boolean;
  onClose: () => void;
  onConfirm: (motivo: string) => void;
}

export const RejectReasonModal = ({ open, count, isPending, onClose, onConfirm }: Props) => {
  const [motivo, setMotivo] = useState("");

  // El componente nunca se desmonta (el padre solo alterna `open`), así que
  // el motivo de un rechazo ya confirmado sobrevive en el state -- se limpia
  // cada vez que el modal se vuelve a abrir, sin depender de que el cierre
  // (cancelar o confirmar) lo haya limpiado.
  useEffect(() => {
    if (open) setMotivo("");
  }, [open]);

  const handleClose = () => {
    setMotivo("");
    onClose();
  };

  const handleConfirm = () => {
    if (!motivo.trim()) {
      toast.error("Debes indicar el motivo del rechazo.");
      return;
    }
    onConfirm(motivo.trim());
  };

  if (!open) return null;

  return (
    <CustomModal open={open} onClose={handleClose}>
      <div className="space-y-4" style={{ minWidth: "420px" }}>
        <div className="flex items-center gap-2">
          <CancelCircleIcon color="#E53E3E" size={28} />
          <h3 className="text-lg font-semibold text-blue-400">
            Rechazar {count > 1 ? `${count} registros` : "registro"}
          </h3>
        </div>

        <div>
          <label className="block text-sm font-semibold text-black mb-1">
            Motivo del rechazo <span className="text-red-500">*</span>
          </label>
          <textarea
            autoFocus
            className="w-full border border-gray-300 rounded-md p-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-red-200"
            rows={4}
            maxLength={500}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder="Ingresa el motivo (obligatorio, visible para quien hizo la solicitud)"
          />
          <div className="text-right text-xs text-gray-400 mt-1">{motivo.length}/500</div>
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <CustomButton type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </CustomButton>
          <CustomButton
            type="button"
            className="!bg-red-500 hover:!bg-red-600"
            onClick={handleConfirm}
            disabled={isPending}
          >
            Confirmar rechazo
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
