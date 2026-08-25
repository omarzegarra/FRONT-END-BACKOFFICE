import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalValidadoresMantenimientoFideicomiso } from "./useModalValidadoresMantenimientoFideicomiso";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ORDEN_VALIDADOR } from "modules/bookkeeping/modules/preficha/const/orden-validador.const";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface IModalValidadoresMantenimientoFideicomisoProps {
    onClose?: () => void;
    open?: boolean;
    companyCode?: number;
}

export const ModalValidadoresMantenimientoFideicomiso = ({
    open, onClose, companyCode
}: IModalValidadoresMantenimientoFideicomisoProps) => {
    const {
        control,
        handleSubmit,
        isValid,
        isSubmitting
    } = useModalValidadoresMantenimientoFideicomiso(onClose, companyCode, open);

    return (
        <CustomModal
            width="1200px"
            open={open}
            onClose={onClose}
        >
            <h3 className="font-medium text-xl text-blue-400 lg:text-3xl mb-6">
                Agregar Validadores
            </h3>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 mb-6">
                    <CustomSelectForms
                        name="cantidadValidadores"
                        label="Cantidad de Validadores"
                        control={control}
                        options={ORDEN_VALIDADOR}
                        width="100%"
                        variant="secondary"
                    />
                    <CustomInput
                        name='correo'
                        hasValidation
                        label='Correo'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Digite el correo'
                    />
                </div>
                <div className="flex justify-end gap-4 mb-6">
                    <CustomButton
                        variant="outline"
                        onClick={onClose}
                        className="min-w-[150px]"
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        className="min-w-[150px]"
                    >
                        {isSubmitting ? "Agregando..." : "Agregar"}
                    </CustomButton>
                </div>
            </form>

        </CustomModal>
    )
}