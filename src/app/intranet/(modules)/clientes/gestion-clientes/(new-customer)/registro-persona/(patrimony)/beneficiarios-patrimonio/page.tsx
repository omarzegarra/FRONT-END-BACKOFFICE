import { BeneficiaryPatrimonyContainer } from 'modules/customer-registration/registration-card/patrimony/modules/beneficiary-patrimony/components/BeneficiaryPatrimonyContainer';
import { Suspense } from 'react';

export default function BeneficiariosPatrimonioPage() {
	return (
		<Suspense>
			<BeneficiaryPatrimonyContainer />
		</Suspense>
	);
}
