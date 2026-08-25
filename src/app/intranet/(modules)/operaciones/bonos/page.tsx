import { BonosContainer } from 'modules/bookkeeping/modules/bonos/ui/BonosContainer';
import { Suspense } from 'react';

const BonosPage = () => {
    return (
        <Suspense>
            <BonosContainer />
        </Suspense>
    );
};

export default BonosPage;