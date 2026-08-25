'use client';

import { FilterBoxCustomerProfiling } from './FilterBoxCustomerProfiling/FilterBoxCustomerProfiling';
import { TableCustomerProfiling } from './TableCustomerProfiling/TableCustomerProfiling';

export const CustomerProfilingContainer = () => {
	return (
		<div className='w-full min-h-dvh space-y-4'>
			<FilterBoxCustomerProfiling />
			<TableCustomerProfiling />
		</div>
	);
};
