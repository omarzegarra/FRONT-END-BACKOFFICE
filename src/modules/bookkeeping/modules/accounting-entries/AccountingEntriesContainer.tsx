'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxAccountingEntries } from './ui/filterbox-accounting-close/FilterBoxAccountingEntries';
import { AccountingEntriesTable } from './ui/accounting-close-table/AccountingEntriesTable';

export const AccountingEntriesContainer = () => {
	return (
		<RowSelectProvider>
			<div className='w-full space-y-4'>
				<FilterBoxAccountingEntries />
				<AccountingEntriesTable />
			</div>
		</RowSelectProvider>
	);
};
