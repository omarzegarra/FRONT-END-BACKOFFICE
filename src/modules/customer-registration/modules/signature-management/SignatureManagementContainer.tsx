'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FiltersSignatureManagement } from './components/FiltersSignatureManagementBox/FiltersSignatureManagement';
import { TableDataSignature } from './components/TableSignatureManagement/TableDataSignature';

export const SignatureManagementContainer = () => {
	return (
		<RowSelectProvider>
			<div className='w-full space-y-4'>
				<FiltersSignatureManagement />
				<TableDataSignature />
			</div>
		</RowSelectProvider>
	);
};
