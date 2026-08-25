import ConveniosContainer from '../../../../../../modules/bookkeeping/modules/convenios/ui/ConveniosContainer';
import { Suspense } from 'react';

const GestionConveniosPage = () => {
    return (
        <Suspense>
            <ConveniosContainer activeView="convenios" />
        </Suspense>
    );
};

export default GestionConveniosPage;
