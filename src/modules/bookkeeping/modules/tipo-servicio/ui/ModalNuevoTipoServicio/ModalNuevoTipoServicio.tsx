import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { SearchField } from "modules/bookkeeping/modules/preficha/ui/SearchField/SearchField";
import { useModalNuevoTipoServicio } from "./useModalNuevoTipoServicio";
import { ITipoServicio } from "../../interface/tipo-servicio-fideicomiso.interface";

interface IModalNuevoTipoServicioProps {
    onClose?: () => void;
    open?: boolean;
    editData?: ITipoServicio | null;
}

export const ModalNuevoTipoServicio = ({
    open,
    onClose,
    editData
}: IModalNuevoTipoServicioProps) => {

    const isEdit = !!editData;

    const {
        handleSubmit,
        control,
        isValid,
        isSubmitting
    } = useModalNuevoTipoServicio(onClose, open, editData);

    return (
        <CustomModal
            width="1200px"
            open={open}
            onClose={onClose}
        >
            <h3 className="font-medium text-xl text-blue-400 lg:text-3xl mb-6">
                {isEdit ? "Editar Tipo de Pago Servicio" : "Mantenimiento Tipo de Pago Servicio"}
            </h3>
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    <CustomInput
                        name='nombreTipoServicio'
                        hasValidation
                        label='Nombre de Tipo de Servicio'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Digite el nombre de tipo de servicio'
                    />
                    {!isEdit && (
                        <>
                            <CustomInput
                                name='nombreEmpresa'
                                hasValidation
                                label='Nombre Empresa'
                                variant='secondary'
                                control={control}
                                width='100%'
                                placeholder='Digite el nombre de empresa'
                            />
                            <CustomInput
                                name='ruc'
                                hasValidation
                                label='RUC'
                                variant='secondary'
                                control={control}
                                width='100%'
                                placeholder='Digite el número ruc'
                            />
                        </>
                    )}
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
                        {isSubmitting
                            ? (isEdit ? "Actualizando..." : "Agregando...")
                            : (isEdit ? "Actualizar" : "Agregar")
                        }
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    )

}