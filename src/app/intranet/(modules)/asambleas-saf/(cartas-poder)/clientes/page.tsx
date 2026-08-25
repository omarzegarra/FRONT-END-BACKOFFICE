import { ClientesLayout } from 'modules/asambleas-saf/modules/clientes/layout/ClientesLayout';
import { Suspense } from 'react';

const ClientesPage = () => {
    return (
        <Suspense>
            <ClientesLayout />
        </Suspense>
    );
};

export default ClientesPage;
