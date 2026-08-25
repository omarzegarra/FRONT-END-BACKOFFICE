import { CompanyTypesLayout } from 'modules/customer-registration/registration-card/company-type/CompanyTypesLayout';
import { Suspense } from 'react';

const CompanyTypesPage = () => {
	return (
		<Suspense>
			<CompanyTypesLayout />
		</Suspense>
	);
};

export default CompanyTypesPage;
