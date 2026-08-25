import { AccountStatementsExcelContainer } from 'modules/eecc/modules/account-statements-excel/ui/AccountStatementsExcelContainer';
import { Suspense } from 'react';

const AccountStatementsExcelPage = () => {
    return (
        <Suspense>
            <AccountStatementsExcelContainer />
        </Suspense>
    );
};

export default AccountStatementsExcelPage;