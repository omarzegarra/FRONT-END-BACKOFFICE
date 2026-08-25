import { SetupAsambleaLayout } from 'modules/asambleas-saf/modules/setup-admin/layout/SetupAsambleaLayout';
import { Suspense } from 'react';

const MainConfigAsambleaPage = () => {
    return (
        <Suspense>
            <SetupAsambleaLayout />
        </Suspense>
    );
};

export default MainConfigAsambleaPage;
