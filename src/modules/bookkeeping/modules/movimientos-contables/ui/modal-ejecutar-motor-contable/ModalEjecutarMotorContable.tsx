import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalEjecutarMotorContable } from "./useModalEjecutarMotorContable";
import { Alert } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { EjecutarMotorContableSchema } from "../../schema/ejecutar-motor-contable.schema";

interface Props {
    open: boolean;
    onClose: () => void;
    patrimonio: string;
    //
    initialValues?: Partial<EjecutarMotorContableSchema>;
}

export const ModalEjecutarMotorContable = ({
    open,
    onClose,
    patrimonio,
    initialValues
}: Props) => {

    const {
        control,
        handleSubmit,
        isValid,
        isPending,
        errorMessage,

        transaccionList,
        filteredTransacciones,
        searchTransaccion,
        handleSearchTransaccion,
        isFetchingTransacciones,

        monedasList,
        isFetchingMonedas
    } = useModalEjecutarMotorContable(patrimonio, open, onClose, initialValues);

    return (
        <CustomModal width="760px" open={open} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Ejecutar Motor Contable
                </h3>

                { errorMessage && (
                    <Alert severity="error">
                        { errorMessage }
                    </Alert>
                )}

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <CustomInput
                        name="patrimonio"
                        label="Patrimonio"
                        control={ control }
                        width="100%"
                        disabled
                        variant="secondary"
                    />

                    <CustomSearchInput
                        name="transaccion"
                        label="Transacción"
                        control={ control }
                        width="100%"
                        options={
                            searchTransaccion.length >= 2? filteredTransacciones: transaccionList   
                        }
                        onSearch={ handleSearchTransaccion }
                        loading={ isFetchingTransacciones }
                        placeholder="Digite la transacción"
                        variant="secondary"
                    />

                    <CustomSelectForms
                        name="moneda"
                        label="Moneda"
                        control={ control }
                        options={ monedasList }
                        width="100%"
                        variant="secondary"
                        isLoading={ isFetchingMonedas }
                    />

                    <CustomInput
                        name="monto"
                        label="Monto"
                        control={ control }
                        width="100%"
                        type="number"
                        placeholder="0.00"
                        variant="secondary"
                    />

                    <CustomInput
                        name="referencia"
                        label="Referencia"
                        control={ control }
                        width="100%"
                        type="number"
                        placeholder="ID operación origen"
                        variant="secondary"
                    />

                    <CustomInput
                        name="tipoCambio"
                        label="Tipo de cambio"
                        control={ control }
                        width="100%"
                        type="number"
                        placeholder="1.00"
                        variant="secondary"
                    />

                    <div className="lg:col-span-2">
                        <CustomInput
                            name="descripcion"
                            label="Descripción"
                            control={ control }
                            width="100%"
                            placeholder="Descripción del comprobante"
                            variant="secondary"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-6">
                    <CustomButton
                        variant="outline"
                        type="button"
                        onClick={ onClose }
                        disabled={ isPending }
                    >
                        Cancelar
                    </CustomButton>

                    <CustomButton
                        type="submit"
                        disabled={ !isValid|| isPending }
                    >
                        { isPending? "Ejecutando...": "Ejecutar" }
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    );
};