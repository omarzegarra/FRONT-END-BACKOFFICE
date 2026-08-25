import { OriginFundsDataContainer } from 'modules/customer-registration/registration-card/patrimony/modules/origin-funds-data/OriginFundsDataContainer';
import { Suspense } from 'react';

const OriginFundsData = () => {
	return (
		<Suspense>
			<OriginFundsDataContainer />
		</Suspense>
	);
};

export default OriginFundsData;
