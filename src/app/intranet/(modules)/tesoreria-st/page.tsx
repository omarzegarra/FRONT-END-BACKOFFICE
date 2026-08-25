import { Welcome } from 'modules/navigation/components/Welcome/Welcome';
import { Suspense } from 'react';

export default function TesoreriaSTPage() {
    return (
        <Suspense>
            <Welcome title="Tesorería ST" />
        </Suspense>
    );
}
