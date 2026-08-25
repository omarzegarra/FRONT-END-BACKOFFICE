import { AccountingFideicomisoContainer } from 'modules/bookkeeping/modules/contabilidad-fideicomiso/ui/AccountingFideicomisoContainer';
import { Suspense } from 'react';

const AccountingFideicomisoPage = () => {
	return (
		<Suspense>
			<AccountingFideicomisoContainer />
		</Suspense>
	);
};

export default AccountingFideicomisoPage;
