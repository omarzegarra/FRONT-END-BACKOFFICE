import { GenCartaPoderLayout } from 'modules/asambleas-saf/modules/generacion-cp/layout/GeneradorCPLayout';
import { Suspense } from 'react';

const GenCartaPoderPage = () => {
    return (
        <Suspense>
            <GenCartaPoderLayout />
        </Suspense>
    );
};

export default GenCartaPoderPage;