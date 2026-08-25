import { DocumentUploadIcon, FileIcon, SearchIcon, SmsTrackingIcon } from "@global/icons";
import { CycleIcon } from "@global/icons/CycleIcon";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { getYearsAsambleas } from "modules/asambleas-saf/modules/setup-admin/utils/setup-asambleas.utils";
import { useAsambleaRegistrantesFilters } from "./useAsambleaRegistrantesFilters";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";

const AsambleaRegistrantesFilters = () => {

    const { 
        control,
        handleSubmit,
        isFetchingListConvAsamblea, 
        listConvocatoriaAsamblea,
        isValid, onSelectConvocatoria,
        handleRegisterToWebinar, listRegistrantesSelected, handleActualizarTable, listRegEnvioSelected, handleSendEmailInvitation,
        asistantList, isFetchingAsistantList
    } = useAsambleaRegistrantesFilters();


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

                    <CustomSearchInput
                        name='asambleaConvId'
                        label='Asamblea'
                        options={listConvocatoriaAsamblea}
                        placeholder='Seleccionar Asamblea'
                        loading={isFetchingListConvAsamblea}
                        control={control}
                        width='100%'
                        onSelect={onSelectConvocatoria}
                    />

                    <CustomDatePickerDisableDates
                        name='fechaAsamblea'
                        label='Fecha Corte'
                        control={control}
                        width='100%'
                    />

                    <CustomSearchInput
                        name='registranteId'
                        label='Asistente'
                        options={asistantList}
                        placeholder='Seleccionar Asistente'
                        loading={isFetchingAsistantList}
                        control={control}
                        width='100%'
                    />

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-y-4 gap-x-6 mt-4 xl:max-w-[100%] xl:ml-auto">

                    {/* Grupo 1 – Izquierda */}
                    <div className="grid grid-cols-2 gap-2">
                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="button"
                            className="h-10"
                            disabled={!isValid}
                            onClick={handleActualizarTable}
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
                            variant="outline"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            onClick={handleRegisterToWebinar}
                            disabled={listRegistrantesSelected.length === 0}
                        >
                            <DocumentUploadIcon className="text-base" fill="#154597" />
                            Registrar a Webinar
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled
                            //onClick={handleGenerateCPMasivo}
                        >
                            <FileIcon className="text-base" fill="#154597" />
                            Nuevo Asistente
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listRegEnvioSelected.length === 0}
                            onClick={handleSendEmailInvitation}
                        >
                            <SmsTrackingIcon className="text-base" fill="#154597" />
                            Enviar Invitación
                        </CustomButton>

                    </div>
                </div>

            </form>
        </div>
    );
}

export default AsambleaRegistrantesFilters