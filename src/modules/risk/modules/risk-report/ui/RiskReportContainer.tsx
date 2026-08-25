'use client';

import { RowSelectProvider } from '@global/providers/RowSelectProvider';
import { FilterBoxRiskReport } from './filterbox-risk-report/FilterBoxRiskReport';
import { RiskReportTable } from './massive-risk-report/RiskReportTable';
import { RiskReportItemFormat } from '../interfaces/risk-report.interface';

export const RiskReportContainer = () => {
	return (
		<RowSelectProvider<RiskReportItemFormat>>
			<div className='w-full space-y-4'>
				<FilterBoxRiskReport />
				<RiskReportTable />
			</div>
		</RowSelectProvider>
	);
};
