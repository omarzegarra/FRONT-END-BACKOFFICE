'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { ActiveTypeTable } from './ActiveTypeTable/ActiveTypeTable';

export const ActiveTypeContainer = () => {
	return (
		<RowSelectProvider>
			<ActiveTypeTable />
		</RowSelectProvider>
	);
};
