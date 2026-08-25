import { AddressDataContainer } from 'modules/customer-registration/registration-card/natural-person/modules/address-data/AddressDataContainer';
import { Suspense } from 'react';

const AddressDataPage = () => {
	return (
		<Suspense>
			<AddressDataContainer />
		</Suspense>
	);
};

export default AddressDataPage;
