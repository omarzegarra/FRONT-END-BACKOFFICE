import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface Props {
    open: boolean;
    onClose: () => void;
    movimiento?: IMovimientosContablesItem | null;
    cantidadSeleccionados?: number;
    onConfirm: () => void;
    isPending: boolean;
}

export const ModalEliminarMovimientoContable = ({ open, onClose, movimiento, cantidadSeleccionados, onConfirm, isPending }: Props) => (
    <CustomModal open={open} onClose={onClose}>
        <div className="flex flex-col items-center gap-4 text-blue-400 mt-8">
            <h3 className="font-bold text-xl text-center">
                ¿Estás seguro de que deseas eliminar el asiento contable?
            </h3>
            <p className="text-sm text-gray-500">
                { cantidadSeleccionados
                    ? `${cantidadSeleccionados} asiento(s) seleccionado(s)`
                    : `Comprobante: ${movimiento?.comprobante}` }
            </p>
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
                <CustomButton variant="outline" onClick={onClose} disabled={isPending}>Cancelar</CustomButton>
                <CustomButton variant="danger" onClick={onConfirm} disabled={isPending}>
                    {isPending ? "Eliminando..." : "Eliminar"}
                </CustomButton>
            </div>
        </div>
    </CustomModal>
);