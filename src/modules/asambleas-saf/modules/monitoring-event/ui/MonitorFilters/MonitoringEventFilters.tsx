import { DocumentUploadIcon, SavingIcon, SearchIcon, StatisticsIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { getYearsAsambleas } from "modules/asambleas-saf/modules/setup-admin/utils/setup-asambleas.utils";
import { useMonitoringEventFilters } from "./useMonitoringEventFilters";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CycleIcon } from "@global/icons/CycleIcon";
import { STATUS_ASISTANT_ZOOM_OPTIONS } from "../../const/monitor-event.const";
import { DownloadIcon } from "@global/icons/DownloadIcon";

const MonitoringEventFilters = () => {

    const {
        control,
        handleSubmit,
        isFetchingListConvAsamblea,
        listConvocatoriaAsamblea,
        isValid,
        onSelectConvocatoria,
        handleExportAsistencia,
        asistantList, isFetchingAsistantList, handleUpdateStatusAttendance,
        handleUpdateRepresentation,
        isFetchingListAttendanceIN,
        handleSaveInstallation,
        handleDownloadInstallation
    } = useMonitoringEventFilters();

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
                        name='convocatoriaId'
                        label='Asamblea Convocatoria'
                        options={listConvocatoriaAsamblea}
                        placeholder='Seleccionar Asamblea'
                        loading={isFetchingListConvAsamblea}
                        control={control}
                        width='100%'
                        onSelect={onSelectConvocatoria}
                    />
{/* 
                    <CustomInput
                        control={control}
                        name='requiredQuorum'
                        label='Quorum Requerido'
                        width='100%'
                        placeholder=''
                        backgroundColor='#F5F5F5'
                        disabled
                    />
*/}
                    <CustomInput
                        control={control}
                        name='currentQuorum'
                        label='Quorum Actual'
                        width='100%'
                        placeholder=''
                        //variant='secondary'
                        backgroundColor='#F5F5F5'
                        isLoading={isFetchingListAttendanceIN}
                        disabled
                    />

                    <CustomSearchInput
                        name='status'
                        label='Status'
                        options={STATUS_ASISTANT_ZOOM_OPTIONS}
                        placeholder='Seleccionar Status'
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
                            variant="report"
                            sizes="sm"
                            type="submit"
                            className="h-10"
                            disabled={!isValid}
                            onClick={handleUpdateStatusAttendance}
                        >
                            <CycleIcon iconColor="#f8f4f4ff" className="mr-2"/>
                            Actualizar Status
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={!isValid}
                            onClick={handleUpdateRepresentation}
                        >
                            <StatisticsIcon />
                            Calcular Quorum
                        </CustomButton>

                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block" />

                    {/* Grupo 2 – Derecha */}
                    <div className="flex flex-wrap lg:flex-nowrap justify-end items-center gap-4">
                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="submit"
                            className="h-10 px-4"
                            disabled={!isValid}
                        >
                            <SearchIcon className="text-base text-white" />
                            Listar Asistencia
                        </CustomButton>

                        <CustomButton
                            variant="outline"
                            sizes="sm"
                            type="button"
                            className="h-10 gap-x-2.5 px-4"
                            disabled={!isValid}
                            onClick={handleExportAsistencia}
                        >
                            <DocumentUploadIcon className="text-base" fill="#154597" />
                            Exportar Lista
                        </CustomButton>

                        {/* BOTÓN: GUARDAR INSTALACIÓN */}
                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-10 gap-x-2.5 px-4"
                            disabled={!isValid}
                            onClick={handleSaveInstallation}
                        >
                            <SavingIcon fill="#ffffff" className="text-base" />
                            Guardar Instalación
                        </CustomButton>

                        {/* BOTÓN: DESCARGAR CSV (Corregido y Compacto) */}
                        <div className="relative group flex items-center">
                            <CustomButton
                                variant="outline"
                                sizes="sm"
                                type="button"
                                className="h-10 !w-10 !min-w-0 !p-0 flex justify-center items-center gap-0" 
                                disabled={!isValid}
                                onClick={handleDownloadInstallation}
                                title="Descarga CSV de Instalacion"
                            >
                                <DownloadIcon className="text-base" fill="#154597" />
                            </CustomButton>
                        </div>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default MonitoringEventFilters