import { AsistenciaPreviewLayout } from 'modules/asambleas-saf/modules/nomina-previo/layout/AsistenciaPreviewLayout';
import { Suspense } from 'react';

const AsistenciaPreviewPage = () => {
    return (
        <Suspense>
            <AsistenciaPreviewLayout />
        </Suspense>
    );
};

export default AsistenciaPreviewPage;
