import { UifReportContainer } from 'modules/uif/uif-reports/components/UifReportContainer';
import { Suspense } from 'react';

const UifReportPage = () => {
	return (
		<Suspense>
			<UifReportContainer />
		</Suspense>
	);
};

export default UifReportPage;
