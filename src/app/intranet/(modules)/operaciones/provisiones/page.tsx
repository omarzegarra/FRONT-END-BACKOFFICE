import ProvisionesContainer from '../../../../../modules/bookkeeping/modules/provisiones/ui/ProvisionesContainer';
import { Suspense } from 'react';

const ProvisionesPage = () => {
    return (
        <Suspense>
            <ProvisionesContainer />
        </Suspense>
    );
};

export default ProvisionesPage;