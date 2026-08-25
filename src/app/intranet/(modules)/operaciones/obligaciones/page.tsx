import { ObligacionesContainerSimple } from 'modules/bookkeeping/modules/obligaciones/ui/ObligacionesContainerSimple';
import { Suspense } from 'react';

const ObligacionesPage = () => {
    return (
        <Suspense>
            <ObligacionesContainerSimple />
        </Suspense>
    );
};

export default ObligacionesPage;