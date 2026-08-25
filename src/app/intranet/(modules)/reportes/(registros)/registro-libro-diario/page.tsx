import { ContainerDailyBookRegister } from 'modules/accounting/modules/daily-book-register/components/ContainerDailyBookRegister';
import { Suspense } from 'react';

const page = () => {
	return (
		<Suspense>
			<ContainerDailyBookRegister />
		</Suspense>
	);
};

export default page;
