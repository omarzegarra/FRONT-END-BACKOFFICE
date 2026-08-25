import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ICuentaMaestraItem } from "../../interface/plan-contable-maestro.interface";
import { DetailItem } from "@ui/DetailItem/DetailItem";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { getEstadoLabel, getTipoCuentaLabel } from "../../utils/cuentaMaestra.utils";
import { formatFecha } from "modules/bookkeeping/modules/tesoreria-st/movimientos/utils/formatFecha";
import { DetalleField } from "../components/DetalleField";

interface ModalDetalleProps {
  detailTarget: ICuentaMaestraItem | null;
  onClose: () => void;
}

export const ModalDetalle = ({ detailTarget, onClose }: ModalDetalleProps) => {
  return (
    <CustomModal open={!!detailTarget} onClose={onClose} width="720px">
      {detailTarget && (
        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold text-blue-400">Detalle de cuenta</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetalleField label="Cuenta" value={detailTarget.cuenta} />
            <DetalleField label="Nombre de cuenta" value={detailTarget.nombreCuenta?.trim()} />
            <DetalleField label="Tipo de cuenta" value={getTipoCuentaLabel(detailTarget.tipoCuenta)} />
            <DetalleField label="Estado" value={getEstadoLabel(detailTarget.estado)} />
            <DetalleField label="Fecha creación" value={formatFecha(detailTarget.fechaCreacion)} />
            <DetalleField label="Usuario creación" value={detailTarget.usuarioCreacion?.trim()} />
            <DetalleField label="Fecha aprobación" value={detailTarget.fechaAprobacion} />
            <DetalleField label="Usuario aprobación" value={detailTarget.usuarioAprobacion?.trim()} />
          </div>
          <DetalleField label="Motivo" value={detailTarget.motivo?.trim()} />
          <div className="flex justify-end">
            <CustomButton variant="outline" onClick={onClose}>Cerrar</CustomButton>
          </div>
        </div>
      )}
    </CustomModal>
  );
};