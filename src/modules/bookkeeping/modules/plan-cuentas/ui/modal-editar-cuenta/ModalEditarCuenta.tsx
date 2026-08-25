import { useForm } from "react-hook-form";
import { IPlanCuentasItem } from "../../interface/planCuentas.interface";
import { useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { CloseIcon } from "@global/icons";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";

interface Props {
    open: boolean;
    onClose: () => void;
    cuenta: IPlanCuentasItem | null;
    onConfirm: (descripcion: string) => void;
    isLoading: boolean;
}

export const ModalEditarCuenta = ({ open, onClose, cuenta, onConfirm, isLoading }: Props) => {
    const { control, handleSubmit, reset } = useForm<{ descripcion: string }>({
        defaultValues: { descripcion: "" }
    });

    useEffect(() => {
        if (cuenta) reset({ descripcion: cuenta.nombre });
    }, [cuenta, reset]);

    const onSubmit = (data: { descripcion: string }) => onConfirm(data.descripcion);

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-blue-400">Editar descripción</h3>
                    <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
                </div>
                <p className="text-sm text-gray-500 mt-1">{cuenta?.codigoCuenta}</p>
            </DialogTitle>
            <DialogContent>
                <form onSubmit={handleSubmit(onSubmit)} className="pt-2 space-y-4">
                    <CustomInput
                        name="descripcion"
                        label="Descripción"
                        control={control}
                        width="100%"
                        variant="secondary"
                    />
                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" className="btn-white-blue px-6 h-10" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn-blue-base px-6 h-10" disabled={isLoading}>
                            {isLoading ? "Guardando..." : "Guardar"}
                        </button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};