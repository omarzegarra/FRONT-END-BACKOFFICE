import { ContainerSalesRegister } from 'modules/accounting/modules/sales-register/components/ContainerSalesRegister';
import { Suspense } from 'react';

const page = () => {
	return (
		<Suspense>
			<ContainerSalesRegister />
		</Suspense>
	);
};

export default page;
