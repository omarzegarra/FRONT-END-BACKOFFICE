import { AccountingCloseContainer } from 'modules/bookkeeping/modules/accounting-close/ui/AccountingCloseContainer';
import { Suspense } from 'react';

const AccountingClosePage = () => {
	return (
		<Suspense>
			<AccountingCloseContainer />
		</Suspense>
	);
};

export default AccountingClosePage;
