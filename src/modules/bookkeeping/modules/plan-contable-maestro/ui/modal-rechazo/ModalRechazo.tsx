import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";

interface ModalRechazoProps {
  open: boolean;
  massRejectOpen: boolean;
  motivoRechazo: string;
  setMotivoRechazo: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export const ModalRechazo = ({
  open,
  massRejectOpen,
  motivoRechazo,
  setMotivoRechazo,
  onClose,
  onConfirm,
}: ModalRechazoProps) => {
  return (
    <CustomModal open={open} onClose={onClose} width="520px">
      <div className="flex flex-col gap-5">
        <h3 className="text-xl font-semibold text-blue-400">
          {massRejectOpen ? "Rechazar cuentas seleccionadas" : "Rechazar cuenta"}
        </h3>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Motivo</label>
          <textarea
            value={motivoRechazo}
            onChange={(e) => setMotivoRechazo(e.target.value)}
            placeholder="Ingrese el motivo del rechazo"
            className="min-h-[120px] resize-none rounded-md border border-blue-400 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-200"
            maxLength={250}
          />
          {!motivoRechazo.trim() && (
            <span className="text-xs text-red-500">El motivo es obligatorio</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CustomButton variant="outline" onClick={onClose}>Cancelar</CustomButton>
          <CustomButton onClick={onConfirm} disabled={!motivoRechazo.trim()}>Rechazar</CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};