import ConveniosContainer from '../../../../../modules/bookkeeping/modules/convenios/ui/ConveniosContainer';
import { Suspense } from 'react';

const GestionClientesPage = () => {
    return (
        <Suspense>
            <ConveniosContainer activeView="clientes" />
        </Suspense>
    );
};

export default GestionClientesPage;
