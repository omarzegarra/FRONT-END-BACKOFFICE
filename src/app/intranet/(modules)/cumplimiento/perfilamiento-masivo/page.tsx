import { ProfilingContainer } from 'modules/profiling/ui/ProfilingContainer';
import { Suspense } from 'react';

const ProfilingPage = () => {
	return (
		<Suspense>
			<ProfilingContainer />
		</Suspense>
	);
};

export default ProfilingPage;
