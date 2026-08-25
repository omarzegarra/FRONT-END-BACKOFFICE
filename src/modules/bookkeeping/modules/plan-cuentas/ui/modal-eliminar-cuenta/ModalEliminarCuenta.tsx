import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { IPlanCuentasItem } from "../../interface/planCuentas.interface";

interface Props {
    open: boolean;
    onClose: () => void;
    cuenta: IPlanCuentasItem | null;
    onConfirm: () => void;
    isLoading: boolean;
}

export const ModalEliminarCuenta = ({ open, onClose, cuenta, onConfirm, isLoading }: Props) => (
    <CustomModalConfirmation
        open={open}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Eliminar cuenta contable"
        content={`Cuenta: ${cuenta?.codigoCuenta} — ${cuenta?.nombre}`}
        question="¿Está seguro que desea eliminar esta cuenta? Esta acción no se puede deshacer."
        labelPrimary={isLoading ? "Eliminando..." : "Eliminar"}
        labelSecundary="Cancelar"
    />
);