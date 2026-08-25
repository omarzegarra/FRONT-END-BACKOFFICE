import { Welcome } from 'modules/navigation/components/Welcome/Welcome';
import { Suspense } from 'react';

const page = () => {
	return (
		<Suspense>
			<Welcome />
		</Suspense>
	);
};

export default page;
