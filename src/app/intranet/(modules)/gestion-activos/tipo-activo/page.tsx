import { ActiveTypeContainer } from 'modules/asset-management/modules/active-type/ui/ActiveTypeContainer';
import { Suspense } from 'react';

const ActiveTypePage = () => {
	return (
		<Suspense>
			<ActiveTypeContainer />
		</Suspense>
	);
};

export default ActiveTypePage;
