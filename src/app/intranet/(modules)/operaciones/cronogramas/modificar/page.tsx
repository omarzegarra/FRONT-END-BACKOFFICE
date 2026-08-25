import { CronogramasMainContainer } from 'modules/operaciones/modules/cronogramas/ui/CronogramasMainContainer';
import { Suspense } from 'react';

const ModificarCronogramasPage = () => {
    return (
        <Suspense>
            <CronogramasMainContainer />
        </Suspense>
    );
};

export default ModificarCronogramasPage;