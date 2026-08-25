'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxAccountingFideicomiso } from './filterbox-accounting-fideicomiso/FilterBoxAccountingFideicomiso';
import { AccountingFideicomisoTable } from './accounting-fideicomiso-table/AccoutingFideicomisoTable';

export const AccountingFideicomisoContainer = () => {

	return (
		<RowSelectProvider>
			<div className='w-full space-y-4'>
				<FilterBoxAccountingFideicomiso />
				<AccountingFideicomisoTable />
			</div>
		</RowSelectProvider>
	);
};
