import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useModalEditarTransaccion } from "./useModalEditarTransaccion";
import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";

interface IModalEditarTransaccionProps {
    open?: boolean;
    onClose?: () => void;
    transaccion: IDinamicaTransaccionItem;
    patrimonio: string;
    onSuccess: (trx: number, descripcion: string) => void;
}

export const ModalEditarTransaccion = ({
    open,
    onClose,
    transaccion,
    patrimonio,
    onSuccess,
}: IModalEditarTransaccionProps) => {

    const { control, handleSubmit, isPending } = useModalEditarTransaccion(
        transaccion,
        patrimonio,
        onSuccess
    );

    return (
        <CustomModal width="500px" open={open} onClose={onClose}>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

                <h3 className="font-medium text-xl text-blue-400">
                    Editar transacción {transaccion.trx}
                </h3>

                <div className="relative">
                    <CustomInput
                        name='descripcion' 
                        label='Nombre de la transacción'
                        variant='secondary' 
                        control={ control } 
                        width='100%'
                        placeholder='Digite el nombre de la transacción' 
                        maxLength={ 200 }
                    />
                </div>

                {/* <Controller
                    name="descripcion"
                    control={control}
                    render={({ field, fieldState }) => (
                        <TextField
                            {...field}
                            label="Nombre de la transacción"
                            fullWidth
                            size="small"
                            variant="outlined"
                            error={Boolean(fieldState.error)}
                            helperText={fieldState.error?.message}
                        />
                    )}
                /> */}

                <div className="grid grid-cols-2 gap-4">
                    <CustomButton variant="outline" type="button" onClick={onClose}>
                        Cancelar
                    </CustomButton>
                    <CustomButton type="submit" disabled={isPending}>
                        {isPending ? "Guardando..." : "Guardar"}
                    </CustomButton>
                </div>

            </form>
        </CustomModal>
    );
};