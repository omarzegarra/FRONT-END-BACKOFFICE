'use client';

import { FilterBoxRefrendoMasive } from './filterbox-refrendo-masive/FilterBoxRefrendoMasive';
import { RefrendoTable } from './refrendo-masive-table/RefrendoTable';
import { RefrendoMasiveProvider } from '../provider/RefrendoMasiveProvider';

export const RefrendoMasiveContainer = () => {
	return (
		<RefrendoMasiveProvider>
			<div className='space-y-4'>
				<FilterBoxRefrendoMasive />
				<RefrendoTable />
			</div>
		</RefrendoMasiveProvider>
	);
};
