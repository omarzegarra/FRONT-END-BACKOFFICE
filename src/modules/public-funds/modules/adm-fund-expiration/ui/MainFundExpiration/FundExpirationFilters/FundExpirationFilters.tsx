import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { useFundExpFilters } from "./useFundExpFilters";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CycleIcon } from "@global/icons/CycleIcon";
import { FileIcon, SearchIcon } from "@global/icons";
import { useFundExpirationContext } from "../../../provider/FundExpirationProvider";
import { RefreshExtornoIcon } from "@global/icons/RefreshExtornoIcon";

const FundExpirationFilters = () => {

    const { control, handleSubmit, isValid, minDate, maxDate,
        handleRefreshTable
    } = useFundExpFilters();

    const { openModalManageAcc } = useFundExpirationContext()

    return (
        <div className='bg-white rounded-[10px] w-full mt-2'>
            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

                    <CustomDatePickerClearable
                        name='anio'
                        view="year"
                        label='Año'
                        control={control}
                        width='100%'
                        clearable
                    />

                    <CustomDatePickerClearable
                        name='mes'
                        view="month"
                        label='Mes'
                        control={control}
                        width='100%'
                        clearable
                        minDate={minDate}
                        maxDate={maxDate}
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
                            onClick={handleRefreshTable}
                        >
                            <RefreshExtornoIcon />
                            Actualizar
                        </CustomButton>
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block" />

                    {/* Grupo 2 – Derecha */}
                    <div className="grid grid-cols-2 lg:grid-cols-2 gap-x-4 gap-y-4">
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
                            onClick={openModalManageAcc}
                        >
                            <FileIcon className="text-base" fill="#154597" />
                            Configurar Cuentas
                        </CustomButton>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default FundExpirationFilters