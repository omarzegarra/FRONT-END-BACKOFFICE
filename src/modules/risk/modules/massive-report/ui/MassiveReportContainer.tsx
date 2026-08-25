'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxMassiveReport } from './filterbox-massive-report/FilterBoxMassiveReport';
import { MassiveReportTable } from './massive-report-table/MassiveReportTable';
import { MassiveReportResultFormat } from '../interfaces/massive-report.interface';

export const MassiveReportContainer = () => {
	return (
		<RowSelectProvider<MassiveReportResultFormat>>
			<div className='w-full space-y-4'>
				<FilterBoxMassiveReport />
				<MassiveReportTable />
			</div>
		</RowSelectProvider>
	);
};
