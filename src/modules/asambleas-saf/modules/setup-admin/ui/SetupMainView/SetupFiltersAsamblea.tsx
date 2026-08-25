import { AddSquareIcon, DocumentUploadIcon, FileIcon, SearchIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useSetupFiltersAsamblea } from "./useSetupFiltersAsamblea";
import { getYearsAsambleas } from "../../utils/setup-asambleas.utils";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";

const SetupFiltersAsamblea = () => {

    const { control, listFondosOpe,
        isFetchingListFondos, handleSubmit, openModalAsambleaMasivo, openModalAsambleaForm,
    errors, isValid, handleExportInfo } = useSetupFiltersAsamblea();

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
                        variant='secondary'
                    />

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

                    <CustomDatePickerClearable
                        name='fechaAsamblea'
                        label='Fecha de Asamblea'
                        control={control}
                        width='100%'
                        floatingLabelText={false}
                        clearable
                    //shouldDisableDate={shouldDisableDate}
                    />

                </div>
                <div className='grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-6'>
                    <CustomButton
                        variant='primary'
                        sizes='sm'
                        type='submit'
                        className='h-10'
                        disabled={!isValid}
                        >
                        <SearchIcon className='text-base text-white' />
                        Buscar
                    </CustomButton>

                    <CustomButton
                        variant='outline'
                        sizes='sm'
                        type='button'
                        className='h-full gap-x-2.5'
                        onClick={() => handleExportInfo()}
                        >
                        <DocumentUploadIcon className='text-base' fill="#154597" />
                        Exportar
                    </CustomButton>

                    <CustomButton
                        variant='report'
                        sizes='sm'
                        type='button'
                        className='h-full gap-x-2.5'
                        onClick={() => openModalAsambleaMasivo()}
                        >
                        <FileIcon className='text-base' fill="#154597" />
                        Carga Masiva
                    </CustomButton>

                    <CustomButton
                        variant='success'
                        sizes='sm'
                        type='button'
                        className='h-full gap-x-2.5'
                        onClick={() => openModalAsambleaForm(null)}
                        >
                        <AddSquareIcon className='text-base' />
                        Nueva Asamblea
                    </CustomButton>

                </div>
            </form>
        </div>
    );
}

export default SetupFiltersAsamblea