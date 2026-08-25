import { MovimientosCxcContainer } from 'modules/bookkeeping/modules/cxc-st/ui/MovimientosCxcContainer';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Movimientos de Cuentas CXC ST',
};

export default function MovimientosCxcPage() {
    return (
        <Suspense>
            <MovimientosCxcContainer />
        </Suspense>
    );
}
