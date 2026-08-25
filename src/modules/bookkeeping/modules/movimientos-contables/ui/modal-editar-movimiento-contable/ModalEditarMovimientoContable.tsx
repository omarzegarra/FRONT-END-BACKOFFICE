import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { useModalEditarMovimientoContable } from "./useModalEditarMovimientoContable";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { Alert } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CurrencyInput } from "@ui/Atoms/CurrencyInput/CurrencyInput";

interface Props {
    open: boolean;
    onClose: () => void;
    movimiento: IMovimientosContablesItem | null;
    patrimonio: string;
}

export const ModalEditarMovimientoContable = ({
    open,
    onClose,
    movimiento,
    patrimonio
}: Props) => {
    const {
        control,
        handleSubmit,
        errors,
        isValid,
        isPending,
        errorMessage
    } = useModalEditarMovimientoContable({ open, onClose, movimiento, patrimonio });

    return (
        <CustomModal width="840px" open={open} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Editar Movimiento Contable
                </h3>

                {errorMessage && (
                    <Alert severity="error">
                        {errorMessage}
                    </Alert>
                )}

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <CustomInput
                        name="cuentaContable"
                        label="Cuenta contable"
                        control={control}
                        width="100%"
                        variant="secondary"
                        hasValidation
                        errorMessage={errors.cuentaContable?.message}
                    />

                    <CustomInput
                        name="fecha"
                        label="Fecha"
                        control={control}
                        width="100%"
                        variant="secondary"
                        hasValidation
                        disabled
                        errorMessage={errors.fecha?.message}
                    />

                    <div className="text-blue-400">
                        <span className="text-xs mb-2 block">Moneda</span>
                        <CurrencyInput
                            name="moneda"
                            control={control}
                            width="100%"
                            maxDecimals={2}
                            placeholder="0.00"
                        />
                    </div>

                    <div className="text-blue-400">
                        <span className="text-xs mb-2 block">Tipo de cambio</span>
                        <CurrencyInput
                            name="tipoCambio"
                            control={control}
                            width="100%"
                            maxDecimals={3}
                            placeholder="1.000"
                        />
                    </div>

                    <div className="lg:col-span-2">
                        <CustomInput
                            name="nombreCuenta"
                            label="Descripción"
                            control={control}
                            width="100%"
                            variant="secondary"
                            hasValidation
                            errorMessage={errors.descripcion?.message}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-6">
                    <CustomButton
                        variant="outline"
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                    >
                        Cancelar
                    </CustomButton>

                    <CustomButton
                        type="submit"
                        disabled={!isValid || isPending}
                    >
                        {isPending ? "Guardando..." : "Guardar"}
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    );
};