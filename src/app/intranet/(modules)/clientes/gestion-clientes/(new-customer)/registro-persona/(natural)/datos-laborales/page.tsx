import { EmploymentDataContainer } from 'modules/customer-registration/registration-card/natural-person/modules/employment-data/EmploymentDataContainer';
import { Suspense } from 'react';

const EmploymentDataPage = () => {
	return (
		<Suspense>
			<EmploymentDataContainer />
		</Suspense>
	);
};

export default EmploymentDataPage;
