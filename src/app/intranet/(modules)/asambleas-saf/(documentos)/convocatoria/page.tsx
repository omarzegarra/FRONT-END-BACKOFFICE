import { ConvocatoriaLayout } from 'modules/asambleas-saf/modules/doc-convocatoria/layout/ConvocatoriaLayout';
import { Suspense } from 'react';

const GestionConvocatoriaPage = () => {
    return (
        <Suspense>
            <ConvocatoriaLayout />
        </Suspense>
    );
};

export default GestionConvocatoriaPage;