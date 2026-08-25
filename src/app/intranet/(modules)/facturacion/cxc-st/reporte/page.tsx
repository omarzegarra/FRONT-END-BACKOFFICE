import { CxcSTContainer } from 'modules/bookkeeping/modules/cxc-st/ui/CxcSTContainer';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'CXC ST',
};

export default function CxcSTPage() {
    return (
        <Suspense>
            <CxcSTContainer />
        </Suspense>
    );
}
