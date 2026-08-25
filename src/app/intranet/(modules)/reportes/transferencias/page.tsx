import { MainBolsaTransferencia } from 'modules/transferencias/components/TableMainTransferencia/MainBolsaTransferencia';
import { Suspense } from 'react';

export default function RegistrarCartaPage() {
    return (
        <Suspense>
            <MainBolsaTransferencia />
        </Suspense>
    );
}
