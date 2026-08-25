import { ContainerGeneralLedgerRegister } from 'modules/accounting/modules/general-ledger-register/components/ContainerGeneralLedgerRegister';
import { Suspense } from 'react';

const page = () => {
	return (
		<Suspense>
			<ContainerGeneralLedgerRegister />
		</Suspense>
	);
};

export default page;
