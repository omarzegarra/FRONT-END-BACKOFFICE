import { DocumentDownloadIcon, DocumentUploadIcon, FileIcon, ProfilePersonsIcon, SearchIcon, SmsTrackingIcon, UserGroupIcon, UserSquareIcon } from "@global/icons";
import { CycleIcon } from "@global/icons/CycleIcon";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { getYearsAsambleas } from "modules/asambleas-saf/modules/setup-admin/utils/setup-asambleas.utils";
import { useAsistenciaPreviewFilters } from "./useAsistenciaPreviewFilters";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";
import { useAsistenciaPreviewContext } from "../../provider/AsistenciaPreviewProvider";
import { OPTIONS_STATUS_REGISTER } from "../../const/asistencia-preview.const";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";

const AsistenciaPreviewFilters = () => {

    const {
        control,
        handleSubmit,
        isFetchingListConvAsamblea,
        listConvocatoriaAsamblea,
        isValid,
        onSelectConvocatoria,
        handleRegistrarAsistencia,
        handleExportExcelPrevAsistencia
    } = useAsistenciaPreviewFilters();

    const { listAsistentePrevSelected } = useAsistenciaPreviewContext()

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
                        name='fondo'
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
                        name='statusRegister'
                        label='Estado Asistencia'
                        options={OPTIONS_STATUS_REGISTER}
                        placeholder='Seleccionar status'
                        control={control}
                        width='100%'
                    />

                    <CustomInput
                        control={control}
                        name='nroDocumento'
                        label='Nro. de Documento'
                        width='100%'
                        placeholder=''
                        variant='primary'
                    />

                </div>

                <div className='grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-3'>

                    <CustomButton
                        variant="outline-icon"
                        sizes="sm"
                        type="button"
                        className="h-full gap-x-2.5"
                        disabled={!isValid}
                        onClick={handleExportExcelPrevAsistencia}
                    >
                        <ExcelOutlineIcon className="text-base" fill="#154597" />
                        Exportar Info.
                    </CustomButton>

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
                        disabled={listAsistentePrevSelected.length === 0}
                        onClick={handleRegistrarAsistencia}
                    >
                        <ProfilePersonsIcon />
                        Registrar Asistencia
                    </CustomButton>

                </div>

            </form>
        </div>
    );
}

export default AsistenciaPreviewFilters