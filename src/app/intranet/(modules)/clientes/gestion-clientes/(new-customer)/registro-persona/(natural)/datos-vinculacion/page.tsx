import { LinkageDataContainer } from 'modules/customer-registration/registration-card/natural-person/modules/linkage-data/LinkageDataContainer';
import { Suspense } from 'react';

const LinkageDataPage = () => {
	return (
		<Suspense>
			<LinkageDataContainer />
		</Suspense>
	);
};

export default LinkageDataPage;
