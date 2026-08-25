import { ConsolidatedAccountContainer } from "modules/bookkeeping/modules/consolidated-account/ui/ConsolidatedAccountContainer"
import { Suspense } from "react"

const ConsolidatedAccountsPage = () => {
    return (
        <Suspense>
            <ConsolidatedAccountContainer/>
        </Suspense>
    );
};
export default ConsolidatedAccountsPage;