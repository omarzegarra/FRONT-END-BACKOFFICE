'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxObligaciones } from './filterbox-obligaciones/FilterBoxObligaciones';
import { ObligacionesTable } from './obligaciones-table/ObligacionesTable';

export const ObligacionesContainer = () => {

    return (
        <RowSelectProvider>
            <div className='w-full space-y-4'>
                <FilterBoxObligaciones />
                <ObligacionesTable />
            </div>
        </RowSelectProvider>
    );
};