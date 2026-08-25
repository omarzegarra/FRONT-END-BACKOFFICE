import { DocumentUploadIcon, FileIcon, SearchIcon, SmsTrackingIcon } from "@global/icons";
import { CycleIcon } from "@global/icons/CycleIcon";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { getYearsAsambleas } from "modules/asambleas-saf/modules/setup-admin/utils/setup-asambleas.utils";
import { useConvocatoriaFilters } from "./useConvocatoriaFilters";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";

const ConvocatoriaFilters = () => {

    const { control, handleSubmit, listFondosOpe, isFetchingListFondos, handleUpdateInfoTable, handleGenerateCPMasivo,
        isValid, listSelectedConvConfig, listSelectedPublicar, listSelectedSend,
        shouldDisableDate, handleEnviarFirmaMasivo, handlePublicarExtranetMasivo, disabledActions
    } = useConvocatoriaFilters();

    return (
        <div className='bg-white rounded-[10px] w-full mt-2'>
            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

                    <CustomSearchInput
                        name='anio'
                        label='Año'
                        options={getYearsAsambleas()}
                        placeholder='Seleccionar año'
                        control={control}
                        width='100%'
                    />

                    <CustomDatePickerDisableDates
                        name='fAvisoConv'
                        label='Fecha Aviso Convocatoria'
                        control={control}
                        width='100%'
                        shouldDisableDate={shouldDisableDate}
                    />

                    <CustomSearchInput
                        name='fondo'
                        label='Fondo'
                        options={listFondosOpe}
                        placeholder='Seleccionar Fondo'
                        loading={isFetchingListFondos}
                        control={control}
                        width='100%'
                    />

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                    {/* Grupo 1 – Izquierda */}
                    <div className="grid grid-cols-1">
                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="button"
                            className="h-10"
                            disabled={!isValid}
                            onClick={handleUpdateInfoTable}
                        >
                            <CycleIcon iconColor="#f8f4f4ff" />
                            Actualizar
                        </CustomButton>
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block" />

                    {/* Grupo 2 – Derecha */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-4">
                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="submit"
                            className="h-10"
                            disabled={!isValid}
                        >
                            <SearchIcon className="text-base text-white" />
                            Buscar
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listSelectedConvConfig.length === 0}
                            onClick={handleGenerateCPMasivo}
                        >
                            <FileIcon className="text-base" fill="#154597" />
                            Generar Documentos
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listSelectedPublicar.length === 0 || disabledActions}
                            onClick={handlePublicarExtranetMasivo}
                        >
                            <DocumentUploadIcon className="text-base" fill="#154597" />
                            Publicar Documentos
                        </CustomButton>

                        <CustomButton
                            variant="danger"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listSelectedSend.length === 0 || disabledActions}
                            onClick={handleEnviarFirmaMasivo}
                        >
                            <SmsTrackingIcon className="text-base" fill="#154597" />
                            Enviar Correo
                        </CustomButton>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default ConvocatoriaFilters