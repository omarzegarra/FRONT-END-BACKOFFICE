'use client';

import { RowSelectionProvider } from '@global/providers/RowSelectionProvider';
import { Skeleton } from '@mui/material';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useOperationCustody } from 'modules/values/hooks/useOperationCustody';
import { TableMainSpecialApprovalValues } from './TableMainSpecialApprovalValues';
import { FiltersBox } from 'modules/customer-approval/components/FiltersBox/FiltersBox';
// import { TableMainCustodyValues } from './TableOperationalValues';


export const MainSpecialApprovalContainer = () => {
    const {
        totalElement,
        size,
        page,
        totalPages,
        setUrlParams,
        isFetchingCustody,
        dataTableCustody,
        resetSelectRow,
    } = useOperationCustody();

    return (
        <>
            <FiltersBox
                dataLength={dataTableCustody.length}
                isPending={isFetchingCustody}
            />
            {isFetchingCustody ? (
                <Skeleton
                    variant='rectangular'
                    width='100%'
                    height='400px'
                />
            ) : (
                <TableMainSpecialApprovalValues dataTableCustody={dataTableCustody} />
            )}
            <div className='mt-[25px] mb-3 flex justify-between'>
                {isFetchingCustody ? (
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
                {isFetchingCustody ? (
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

export const MainSpecialApprovalValues = () => {
    return (
        <RowSelectionProvider>
            <MainSpecialApprovalContainer />
        </RowSelectionProvider>
    );
};
