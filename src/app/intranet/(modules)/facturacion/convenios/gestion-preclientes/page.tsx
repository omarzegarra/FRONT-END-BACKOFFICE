import ConveniosContainer from '../../../../../../modules/bookkeeping/modules/convenios/ui/ConveniosContainer';
import { Suspense } from 'react';

const GestionPreclientesPage = () => {
    return (
        <Suspense>
            <ConveniosContainer activeView="clientes" />
        </Suspense>
    );
};

export default GestionPreclientesPage;
