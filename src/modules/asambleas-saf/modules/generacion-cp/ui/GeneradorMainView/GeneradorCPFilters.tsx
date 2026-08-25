import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useGeneradorCPFilters } from "./useGeneradorCPFilters";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon, BackArrow, CheckDirectionIcon, CheckVerifiyIcon, CircleCheckIcon, DocumentUploadIcon, FileIcon, InfoCircleIcon, SearchIcon, SmsTrackingIcon, TimerIcon, UndoIcon } from "@global/icons";
import { getYearsAsambleas } from "modules/asambleas-saf/modules/setup-admin/utils/setup-asambleas.utils";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { LoginBackIcon } from "@global/icons/LoginBackIcon";
import { CycleIcon } from "@global/icons/CycleIcon";

const GeneradorCPFilters = () => {

    const { control, handleSubmit, isValid,
        officialList, isFetchingOfficialList,
        participantList, isFetchingParticipantList, setSearchParticipant, listCartasPoder, listSelectedCPFirma,
        handleGenerateCPMasivo, isFetchingListFondos, listFondosOpe, handleExportCPExcel, listCPoderTable, handleUpdateInfoTable,
        handleEnviarFirmaMasivo, listStatesCartasPoder, isFetchingListStatesCP, handleConsultaLote
    } = useGeneradorCPFilters();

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
                        name='funcionario'
                        label='Funcionario'
                        options={officialList}
                        placeholder='Seleccionar Funcionario'
                        loading={isFetchingOfficialList}
                        control={control}
                        width='100%'
                    />

                    <CustomDatePickerClearable
                        name='fechaCierre'
                        label='Fecha de Cierre'
                        control={control}
                        width='100%'
                        clearable
                    //shouldDisableDate={shouldDisableDate}
                    />

                    <CustomSearchInput
                        name='cliente'
                        label='Partícipe'
                        options={participantList}
                        placeholder='Seleccionar Partícipe'
                        loading={isFetchingParticipantList}
                        control={control}
                        onSearch={setSearchParticipant}
                        width='100%'
                    />

                    <CustomSearchInput
                        name='fondo'
                        label='Fondo'
                        options={listFondosOpe}
                        placeholder='Seleccionar Fondo'
                        loading={isFetchingListFondos}
                        control={control}
                        onSearch={setSearchParticipant}
                        width='100%'
                    />

                    <CustomSearchInput
                        name='estado'
                        label='Estado'
                        options={listStatesCartasPoder}
                        placeholder='Seleccionar Estado'
                        loading={isFetchingListStatesCP}
                        control={control}
                        onSearch={setSearchParticipant}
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
                            onClick={handleUpdateInfoTable}
                        >
                            <CycleIcon iconColor="#f8f4f4ff" />
                            Actualizar
                        </CustomButton>

                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="button"
                            className="h-10"
                            //disabled={!isValid}
                            onClick={handleConsultaLote}
                        >
                            Consultar Lote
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
                            onClick={handleExportCPExcel}
                            disabled={listCPoderTable.length === 0}
                        >
                            <DocumentUploadIcon className="text-base" fill="#154597" />
                            Exportar
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listCartasPoder.length === 0}
                            onClick={handleGenerateCPMasivo}
                        >
                            <FileIcon className="text-base" fill="#154597" />
                            Generar Cartas Poder
                        </CustomButton>

                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            disabled={listSelectedCPFirma.length === 0}
                            onClick={handleEnviarFirmaMasivo}
                        >
                            <SmsTrackingIcon className="text-base" fill="#154597" />
                            Enviar a Firma
                        </CustomButton>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default GeneradorCPFilters