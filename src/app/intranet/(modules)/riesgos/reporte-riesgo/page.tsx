import { RiskReportContainer } from 'modules/risk/modules/risk-report/ui/RiskReportContainer';
import { Suspense } from 'react';

const RiskReportPage = () => {
	return (
		<Suspense>
			<RiskReportContainer />
		</Suspense>
	);
};

export default RiskReportPage;
