import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { getYearsAsambleas } from "../../utils/setup-asambleas.utils";
import { CustomTimeDatePicker } from "@ui/Atoms/CustomTimeDatePicker/CustomTimeDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { useModalAsambleaForm } from "./useModalAsambleaForm";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput";



interface IModalAsambleaForm {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalAsambleaForm = ({
    isOpen,
    onClose
}: IModalAsambleaForm) => {

    const { control, isFetchingListFondos,
        listFondosOpe, isFetchingListMiembrosCdv, listMiembrosCdv,
        onCloseConfirm, onConfirmAction, handleSubmit, modalMethods,
        asambleaFormValue, errors, isValid,
        shouldDisableDate } = useModalAsambleaForm()

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='900px'
        >
            <form
                onSubmit={handleSubmit}
                className='px-4 py-4'>

                <div className="flex items-center gap-3 mb-[20px]">
                    <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
                        {!!asambleaFormValue ? "Editar Asamblea" : "Agregar Asamblea"}
                    </h3>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">

                    <CustomSearchInput
                        name='fondo'
                        label='Fondo'
                        options={listFondosOpe}
                        placeholder='Seleccionar fondo'
                        loading={isFetchingListFondos}
                        control={control}
                        width='100%'
                        variant='secondary'
                    />

                    <div className="grid grid-cols-3 gap-x-3">

                        <div className="col-span-1">
                            <CustomSearchInput
                                name='anio'
                                label='Año'
                                options={getYearsAsambleas()}
                                placeholder='Seleccionar año'
                                control={control}
                                width='100%'
                                variant='secondary'
                            />
                        </div>

                        <div className="col-span-2">
                            <CustomDatePickerDisableDates
                                name='fechaAvisoConv'
                                label='Fecha Aviso Convocatoria'
                                control={control}
                                width='100%'
                                floatingLabelText={false}
                                shouldDisableDate={shouldDisableDate}
                                disableWeekends
                            />
                        </div>

                    </div>

                    <CustomSearchInput
                        name='miembroCdv1'
                        label='Miembro CDV Convocatoria 1'
                        options={listMiembrosCdv}
                        placeholder='Seleccionar miembro de CDV'
                        loading={isFetchingListMiembrosCdv}
                        control={control}
                        width='100%'
                        variant='secondary'
                    />

                    <CustomSearchInput
                        name='miembroCdv2'
                        label='Miembro CDV Convocatoria 2'
                        options={listMiembrosCdv}
                        placeholder='Seleccionar miembro de CDV'
                        loading={isFetchingListMiembrosCdv}
                        control={control}
                        width='100%'
                        variant='secondary'
                    />

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                        <CustomDatePickerDisableDates
                            name='fechaAsamblea1'
                            control={control}
                            label='Fecha Primera Convocatoria'
                            width='100%'
                            floatingLabelText={false}
                            hasValidation
                            errorMessage={errors.fechaAsamblea1?.message}
                            shouldDisableDate={shouldDisableDate}
                            disableWeekends
                        />

                        <CustomTimeDatePicker
                            floatingLabelText={false}
                            name='horaAsamblea1'
                            control={control}
                            label='Hora'
                        />
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                        <CustomDatePickerDisableDates
                            name='fechaAsamblea2'
                            control={control}
                            label='Fecha Segunda Convocatoria'
                            width='100%'
                            floatingLabelText={false}
                            hasValidation
                            errorMessage={errors.fechaAsamblea2?.message}
                            shouldDisableDate={shouldDisableDate}
                            disableWeekends
                        />

                        <CustomTimeDatePicker
                            floatingLabelText={false}
                            name='horaAsamblea2'
                            control={control}
                            label='Hora'
                        />
                    </div>

                    {!!asambleaFormValue
                        ? <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                                <CustomInput
                                    name='estado'
                                    control={control}
                                    label='Estado'
                                    width='100%'
                                    variant="secondary"
                                    disabled
                                />

                                <CustomInput
                                    name='nroConvFinal'
                                    control={control}
                                    label='Nro. Convocatoria Final'
                                    width='100%'
                                    variant="secondary"
                                    disabled
                                />
                        </div>
                        : <></>
                    }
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
