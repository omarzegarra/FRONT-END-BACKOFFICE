import { ActasSTContainer } from 'modules/bookkeeping/modules/actas-st/ui/ActasSTContainer';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tesorería ST - Actas',
};

export default function ActasSTPage() {
    return (
        <Suspense>
            <ActasSTContainer />
        </Suspense>
    );
}
