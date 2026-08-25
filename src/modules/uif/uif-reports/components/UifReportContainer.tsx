'use client';

import { FilterBoxUifReports } from './FilterBoxUifReports/FilterBoxUifReports';
import { TableUifReports } from './TableUifReports/TableUifReports';

export const UifReportContainer = () => {
	return (
		<div className='w-full space-y-4'>
			<FilterBoxUifReports />
			<TableUifReports />
		</div>
	);
};
