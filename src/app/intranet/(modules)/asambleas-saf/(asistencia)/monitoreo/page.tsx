import { MonitorEventLayout } from 'modules/asambleas-saf/modules/monitoring-event/layout/MonitorEventLayout';
import { Suspense } from 'react';

const MonitoreoAsambleaPage = () => {
    return (
        <Suspense>
            <MonitorEventLayout />
        </Suspense>
    );
};

export default MonitoreoAsambleaPage;
