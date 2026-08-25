import { CustomerProfilingContainer } from 'modules/uif/customer-profiling/components/CustomerProfilingContainer';
import { Suspense } from 'react';

const CustomerProfilingPage = () => {
	return (
		<Suspense>
			<CustomerProfilingContainer />
		</Suspense>
	);
};

export default CustomerProfilingPage;
