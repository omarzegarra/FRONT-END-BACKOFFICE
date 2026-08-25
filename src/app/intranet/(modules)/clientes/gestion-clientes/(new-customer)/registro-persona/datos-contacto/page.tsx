import { ContactDataContainer } from 'modules/customer-registration/registration-card/patrimony/modules/contact-data/ContactDataContainer';
import { Suspense } from 'react';

const ContacDataPage = () => {
	return (
		<Suspense>
			<ContactDataContainer />
		</Suspense>
	);
};

export default ContacDataPage;
