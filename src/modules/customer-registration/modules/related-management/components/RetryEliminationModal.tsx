import { useEffect, useState } from "react";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { MessageTextIcon, TrashIcon } from "@global/icons";
import { toast } from "react-toastify";
import { HistorialComentariosModal } from "../../approval-management/components/HistorialComentariosModal";

interface Props {
  open: boolean;
  idVinculacion: number;
  name: string;
  documentNumber: string;
  motivoRechazo: string;
  isPending?: boolean;
  onClose: () => void;
  onConfirm: (comentario: string) => void;
}

export const RetryEliminationModal = ({
  open,
  idVinculacion,
  name,
  documentNumber,
  motivoRechazo,
  isPending,
  onClose,
  onConfirm,
}: Props) => {
  const [comentario, setComentario] = useState("");
  const [showHistorial, setShowHistorial] = useState(false);

  useEffect(() => {
    if (open) setComentario("");
  }, [open]);

  const handleClose = () => {
    setComentario("");
    onClose();
  };

  const handleConfirm = () => {
    if (!comentario.trim()) {
      toast.error("Debes indicar un comentario para reenviar la eliminación.");
      return;
    }
    onConfirm(comentario.trim());
  };

  if (!open) return null;

  return (
    <>
    <CustomModal open={open} onClose={handleClose} hideCloseButton>
      <div className="space-y-4" style={{ minWidth: "420px" }}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrashIcon />
            <h3 className="text-lg font-semibold text-blue-400">Reintentar eliminación</h3>
          </div>
          <ButtonCloseModal onClose={handleClose} className="static" />
        </div>

        <p className="text-sm text-black">
          Estás a punto de reenviar a aprobación la eliminación de{" "}
          <span className="font-medium">{name}</span> ({documentNumber}).
        </p>

        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
            Motivo del rechazo
          </div>
          <div className="bg-red-50 border border-red-100 rounded-md p-3 text-sm text-black whitespace-pre-wrap">
            {motivoRechazo || "Sin motivo registrado."}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-black mb-1">
            Tu comentario <span className="text-red-500">*</span>
          </label>
          <textarea
            autoFocus
            className="w-full border border-gray-300 rounded-md p-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
            rows={4}
            maxLength={500}
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Explica qué corregiste o por qué insistes con la eliminación (obligatorio, visible para el aprobador)"
          />
          <div className="text-right text-xs text-gray-400 mt-1">{comentario.length}/500</div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShowHistorial(true)}
            className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:underline cursor-pointer"
          >
            <MessageTextIcon />
            Ver historial
          </button>
          <div className="flex gap-3">
            <CustomButton type="button" variant="outline" onClick={handleClose} disabled={isPending}>
              Cancelar
            </CustomButton>
            <CustomButton type="button" onClick={handleConfirm} disabled={isPending}>
              Confirmar
            </CustomButton>
          </div>
        </div>
      </div>
    </CustomModal>

    <HistorialComentariosModal
      open={showHistorial}
      idVinculacion={idVinculacion}
      onClose={() => setShowHistorial(false)}
    />
    </>
  );
};
