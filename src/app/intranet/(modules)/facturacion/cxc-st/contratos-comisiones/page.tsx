import { ContratosComisionesContainer } from 'modules/bookkeeping/modules/cxc-st/contratos-comisiones/ContratosComisionesContainer';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = { title: 'Contratos y Comisiones' };

export default function ContratosComisionesPage() {
    return (
        <Suspense>
            <ContratosComisionesContainer/>
        </Suspense>
    )
}