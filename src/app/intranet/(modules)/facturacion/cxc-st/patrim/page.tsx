import { PatrimContainer } from 'modules/bookkeeping/modules/cxc-st/patrim/ui/PatrimContainer';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Patrimonios' };

export default function PatrimPage() {
    return (
        <Suspense>
            <PatrimContainer />
        </Suspense>
    );
}
