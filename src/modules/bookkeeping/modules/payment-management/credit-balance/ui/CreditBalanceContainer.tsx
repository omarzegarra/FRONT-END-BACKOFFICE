'use client';

import { useCreditBalance } from "../hooks/useCreditBalance";
import { CreditBalanceFilterBox } from "./CreditBalanceFilterBox";
import { CreditBalanceTable } from "./CreditBalanceTable";

export const CreditBalanceContainer = () => {
        const {
                control,
                submitFilters,
                handleClean,
                dataTable,
                totalItems,
                totalPages,
                page,
                size,
                setUrlParams,
                isFetchingDataTable,
                openApplyWorkspace,
        } = useCreditBalance();

        return (
                <div className='w-full space-y-5 pt-5'>
                        <section className='overflow-hidden rounded-[18px] border border-[#C9DCF6] shadow-[0_10px_30px_rgba(17,100,231,0.08)]'>
                                <CreditBalanceFilterBox
                                        control={control}
                                        submitFilters={submitFilters}
                                        handleClean={handleClean}
                                />
                        </section>

                        <section className='rounded-[18px] border border-[#C9DCF6] bg-white p-4 shadow-[0_10px_30px_rgba(17,100,231,0.05)]'>
                                <div className='mb-4 flex flex-col gap-3 px-2 py-2 lg:flex-row lg:items-center lg:justify-between'>
                                        <div>
                                                <h2 className='text-lg font-semibold text-[#14205B]'>Listado de Saldos a Favor</h2>
                                                <p className='text-sm text-[#5F7190]'>
                                                        Selecciona una operación para continuar en la misma pantalla de aplicación de pagos.
                                                </p>
                                        </div>
                                        <div className='rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-medium text-[#1164E7]'>
                                                Total: {totalItems} registros
                                        </div>
                                </div>

                                <CreditBalanceTable
                                        data={dataTable}
                                        loading={isFetchingDataTable}
                                        totalItems={totalItems}
                                        totalPages={totalPages}
                                        page={page}
                                        size={size}
                                        setUrlParams={setUrlParams}
                                        onSelectBalance={openApplyWorkspace}
                                />
                        </section>
                </div>
        );
};