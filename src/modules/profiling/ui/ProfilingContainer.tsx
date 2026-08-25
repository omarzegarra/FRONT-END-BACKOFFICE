'use client';

import { ProfilingTable } from './profiling-table/ProfilingTable';
import { FilterBoxProfiling } from './filterbox-profiling/FilterBoxMassiveReport';
import { ProfilingDataProvider } from '../provider/ProfilingDataProvider';

export const ProfilingContainer = () => {
	return (
		<ProfilingDataProvider>
			<div className='w-full space-y-4'>
				<FilterBoxProfiling />
				<ProfilingTable />
			</div>
		</ProfilingDataProvider>
	);
};
