import { AccountStatementsContainer } from 'modules/eecc/modules/account-statements/ui/AccountStatementsContainer';
import { Suspense } from 'react';

const AccountStatementsPage = () => {
	return (
		<Suspense>
			<AccountStatementsContainer />
		</Suspense>
	);
};

export default AccountStatementsPage;
