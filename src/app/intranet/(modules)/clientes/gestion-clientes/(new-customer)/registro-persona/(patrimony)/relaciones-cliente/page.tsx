import { CustomerRelatedContainer } from 'modules/customer-registration/registration-card/patrimony/modules/customer-related/CustomerRelatedContainer';
import { Suspense } from 'react';

const CustomerRelatedPage = () => {
	return (
		<Suspense>
			<CustomerRelatedContainer />
		</Suspense>
	);
};

export default CustomerRelatedPage;
