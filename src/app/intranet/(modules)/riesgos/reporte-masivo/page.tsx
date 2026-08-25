import { MassiveReportContainer } from 'modules/risk/modules/massive-report/ui/MassiveReportContainer';
import { Suspense } from 'react';

const MassiveReportPage = () => {
	return (
		<Suspense>
			<MassiveReportContainer />
		</Suspense>
	);
};

export default MassiveReportPage;
