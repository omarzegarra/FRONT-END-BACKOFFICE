'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxAccountingClose } from './filterbox-accounting-close/FilterBoxAccountingClose';
import { AccountingCloseTable } from './accounting-close-table/AccountingCloseTable';

export const AccountingCloseContainer = () => {
	return (
		<RowSelectProvider>
			<div className='w-full space-y-4'>
				<FilterBoxAccountingClose />
				<AccountingCloseTable />
			</div>
		</RowSelectProvider>
	);
}; 
