'use client';

import { RowSelectionProvider } from '@global/providers/RowSelectionProvider';
import { useBolsaTransferencia } from 'modules/transferencias/hooks/useBolsaTransferencias';
import { FiltersTransferenciaBox } from '../FiltersTrasnferenciaBox/FiltersTransferenciaBox';
import { Skeleton } from '@mui/material';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TableMainTransferencias } from './TableMainTransferencias';
import { RowSelectProvider } from '@global/providers/RowSelectProvider';


export const MainTransferenciaContainer = () => {
    const {
        totalElement,
        size,
        page,
        totalPages,
        setUrlParams,
        isFetchingTransferencias,
        dataTableTransferencias,
        resetSelectRow,
    } = useBolsaTransferencia();

    return (
        <>
            <FiltersTransferenciaBox
                dataLength={dataTableTransferencias.length}
                isPending={isFetchingTransferencias}
            />
            {isFetchingTransferencias ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height='400px'
                />
            ) : (
                <TableMainTransferencias dataTableTransferencias={dataTableTransferencias} />
            )}
            <div className='mt-[25px] mb-3 flex justify-between'>
                {isFetchingTransferencias ? (
                    <Skeleton
                        variant='rectangular'
                        width={200}
                        height={48}
                    />
                ) : (
                    <TotalElementSelect
                        totalElement={totalElement}
                        setUrlParams={setUrlParams}
                        size={size}
                        clearRowSelect={resetSelectRow}
                        lastOpntion={totalElement}
                    />
                )}
                {isFetchingTransferencias ? (
                    <Skeleton
                        variant='rectangular'
                        width={200}
                        height={48}
                    />
                ) : (
                    <PaginationTable
                        totalPages={totalPages}
                        setUrlParams={setUrlParams}
                        pageParams={page}
                        clearRowSelect={resetSelectRow}
                    />
                )}
            </div>
        </>
    );
};

export const MainBolsaTransferencia = () => {
    return (
        <RowSelectProvider>
            <MainTransferenciaContainer />
        </RowSelectProvider>
    );
};
