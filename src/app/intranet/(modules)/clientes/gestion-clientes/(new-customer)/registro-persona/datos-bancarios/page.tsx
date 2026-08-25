import { BankingDataContainer } from 'modules/customer-registration/registration-card/natural-person/modules/banking-data/BankingDataContainer';
import { Suspense } from 'react';

const BankingDataPage = () => {
	return (
		<Suspense>
			<BankingDataContainer />
		</Suspense>
	);
};

export default BankingDataPage;
