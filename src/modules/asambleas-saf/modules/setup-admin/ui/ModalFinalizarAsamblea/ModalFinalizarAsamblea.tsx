import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalFinalAsambleaForm } from "./useModalFinalizarAsamblea";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

interface IModalFinalAsambleaForm {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalFinalAsambleaForm = ({
    isOpen,
    onClose
}: IModalFinalAsambleaForm) => {

    const { control, errors, isValid, onCloseConfirm, onConfirmAction,
        modalMethods, asambleaFinalFormValue, handleSubmit
    } = useModalFinalAsambleaForm();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='600px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <div className="flex items-center gap-3 mb-[20px]">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        Fondo {asambleaFinalFormValue.codFon} - Finalizar Asamblea
                    </h3>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-[15px] gap-x-5">

                    <div className="col-span-2">
                        <CustomInput
                            name='nomFon'
                            label='Nombre Fondo'
                            control={control}
                            width='100%'
                            variant='secondary'
                            disabled
                        />
                    </div>

                    <div className="col-span-1">
                        <CustomInput
                        name='nroConvFinal'
                        label='Nro. de Convocatoria Final'
                        control={control}
                        width='100%'
                        variant='secondary'
                        type="number"
                        hasValidation
                    />
                    </div>

                </div>

                <div
                    className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] sm:grid-cols-2`}
                >
                    <CustomButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={!isValid}
                    >
                        Guardar
                    </CustomButton>
                </div>
            </form>

            <CustomModalConfirmation
                onClose={onCloseConfirm}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title='Confirmar Registro'
                content='¿Está seguro que desea grabar el registro?'
                question=''
            />

        </CustomModal>
    );
};
