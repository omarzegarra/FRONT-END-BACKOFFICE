import { ClientPatrimContainer } from 'modules/bookkeeping/modules/cxc-st/client-patrim/ui/ClientPatrimContainer';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Clientes y Patrimonios' };

export default function ClientPatrimPage() {
    return (
        <Suspense>
            <ClientPatrimContainer />
        </Suspense>
    );
}
