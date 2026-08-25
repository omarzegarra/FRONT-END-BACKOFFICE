import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useClientFundExpFilters } from "./useClientFundExpFilters";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon, DownloadArrowIcon, SearchIcon, TaskSquareIcon } from "@global/icons";
import { formatObjToOptionsSelect } from "modules/public-funds/modules/simulator/utils/formatUtils";
import { PROFILES_FUNDEXPIRATION, STATES_MANAGE_FUNDEXPIRATION } from "../../../const";
import { CustomDatePickerClearable } from "modules/public-funds/atoms/CustomDatePickerClearable";
import { RefreshExtornoIcon } from "@global/icons/RefreshExtornoIcon";

const ClientFundExpFilters = () => {

    const {
        control,
        handleSubmit,
        isValid,
        invesmentFundQuery,
        distribuitorQuery,
        officerQuery,
        participantQuery,
        isSafUser,
        handleRefreshTable,
        handleExportInfo,
        handleExportTransfers,
        handleMigrateToInvestments,
        selectedClientsToMigrate,
        isFetchingIsUser,
        profile
    } = useClientFundExpFilters();

    return (
        <div className='bg-white rounded-[10px] w-full mt-2'>
            <form
                onSubmit={handleSubmit}
                className='px-[15px] py-4 lg:px-[26px]'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

                    <CustomSearchInput
                        control={control}
                        name='invFund'
                        label='Fondo de Inversión'
                        width='100%'
                        options={invesmentFundQuery.listOptionsSelect}
                        loading={invesmentFundQuery.isFetchingListOptionsSelect}
                    />

                    <CustomSearchInput
                        control={control}
                        name='distAgent'
                        label='Distribuidor'
                        width='100%'
                        options={distribuitorQuery.listOptionsSelect}
                        loading={distribuitorQuery.isFetchingListOptionsSelect}
                    />

                    <CustomSearchInput
                        control={control}
                        name='functionary'
                        label='Funcionario Comercial'
                        width='100%'
                        options={officerQuery.listOptionsSelect}
                        loading={officerQuery.isFetchingListOptionsSelect}
                    />

                    <CustomSearchInput
                        control={control}
                        name='client'
                        label='Partícipe'
                        width='100%'
                        options={participantQuery.listOptionsSelect}
                        loading={participantQuery.isFetchingListOptionsSelect}
                    />

                    <CustomSearchInput
                        control={control}
                        name='status'
                        label='Estado'
                        width='100%'
                        options={formatObjToOptionsSelect(STATES_MANAGE_FUNDEXPIRATION)}
                        loading={invesmentFundQuery.isFetchingListOptionsSelect}
                    />

                    <CustomDatePickerClearable
                        control={control}
                        name='expirationDate'
                        label='Fecha de Vencimiento'
                        width='100%'
                        clearable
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
                    <div className={`grid gap-x-4 gap-y-4 ${profile === PROFILES_FUNDEXPIRATION.TREASURY ? "grid-cols-4" : "grid-cols-2"}`}>

                        {profile === PROFILES_FUNDEXPIRATION.TREASURY &&
                        <>
                        <CustomButton
                                variant="report"
                                sizes="sm"
                                type="button"
                                className="h-10 gap-2 disabled:!bg-[#BEC8D0] disabled:cursor-not-allowed"
                                onClick={handleExportTransfers}
                                disabled={!isValid}
                            >
                                <DownloadArrowIcon className="text-base text-white" />
                                Transferencias
                            </CustomButton>

                            <CustomButton
                                variant='outline-icon'
                                sizes='sm'
                                type='button'
                                className='h-10 gap-x-2.5'
                                disabled={selectedClientsToMigrate.length === 0}
                                onClick={handleMigrateToInvestments}
                            >
                                <TaskSquareIcon className='text-base text-blue' />
                                Migrar a Inversiones
                            </CustomButton>
                        </>
                            
                        }

                        <CustomButton
                            variant="primary"
                            sizes="sm"
                            type="submit"
                            className="h-10"
                            disabled={!isValid || isFetchingIsUser}
                        >
                            <SearchIcon className="text-base text-white" />
                            Buscar
                        </CustomButton>


                        <CustomButton
                            variant="success"
                            sizes="sm"
                            type="button"
                            className="h-full gap-x-2.5"
                            onClick={handleExportInfo}
                            disabled={!isValid || isFetchingIsUser}
                        >
                            <DownloadArrowIcon className="text-base" fill="#154597" />
                            Reporte Comercial
                        </CustomButton>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default ClientFundExpFilters