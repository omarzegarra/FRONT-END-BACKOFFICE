import { ProxiesClientDataContainer } from 'modules/customer-registration/registration-card/patrimony/modules/proxies-client-data/ProxiesClientDataContainer';
import { Suspense } from 'react';

const ProxiesClientPatrimony = () => {
	return (
		<Suspense>
			<ProxiesClientDataContainer />
		</Suspense>
	);
};

export default ProxiesClientPatrimony;
