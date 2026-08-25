import { AccountingEntriesContainer } from 'modules/bookkeeping/modules/accounting-entries/AccountingEntriesContainer';
import { Suspense } from 'react';

const AccountingEntriesPage = () => {
	return (
		<Suspense>
			<AccountingEntriesContainer />
		</Suspense>
	);
};

export default AccountingEntriesPage;
