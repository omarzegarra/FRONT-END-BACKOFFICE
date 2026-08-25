import TesoreriaSTContainer from 'modules/bookkeeping/modules/tesoreria-st/ui/TesoreriaSTContainer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tesorería ST - Cuentas Bancarias',
};

export default function PrometeoSTPage() {
    return <TesoreriaSTContainer />;
}
