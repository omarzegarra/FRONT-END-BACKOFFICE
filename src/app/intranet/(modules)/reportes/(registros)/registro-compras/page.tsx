import { ContainerPurchaseRegister } from 'modules/accounting/modules/purchase-register/components/ContainerPurchaseRegister';
import { Suspense } from 'react';

const Page = () => {
	return (
		<Suspense>
			<ContainerPurchaseRegister />
		</Suspense>
	);
};

export default Page;
