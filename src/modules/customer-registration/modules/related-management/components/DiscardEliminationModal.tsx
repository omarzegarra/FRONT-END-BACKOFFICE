import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { CancelCircleIcon } from "@global/icons";

interface Props {
  open: boolean;
  name: string;
  documentNumber: string;
  motivoRechazo: string;
  isPending?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DiscardEliminationModal = ({
  open,
  name,
  documentNumber,
  motivoRechazo,
  isPending,
  onClose,
  onConfirm,
}: Props) => {
  if (!open) return null;

  return (
    <CustomModal open={open} onClose={onClose} hideCloseButton>
      <div className="space-y-4" style={{ minWidth: "420px" }}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CancelCircleIcon />
            <h3 className="text-lg font-semibold text-blue-400">Descartar eliminación</h3>
          </div>
          <ButtonCloseModal onClose={onClose} className="static" />
        </div>

        <p className="text-sm text-black">
          Estás a punto de descartar la eliminación de <span className="font-medium">{name}</span> (
          {documentNumber}). Volverá a estar Activo.
        </p>

        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
            Motivo del rechazo
          </div>
          <div className="bg-red-50 border border-red-100 rounded-md p-3 text-sm text-black whitespace-pre-wrap">
            {motivoRechazo || "Sin motivo registrado."}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <CustomButton type="button" variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </CustomButton>
          <CustomButton type="button" onClick={onConfirm} disabled={isPending}>
            Confirmar
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
