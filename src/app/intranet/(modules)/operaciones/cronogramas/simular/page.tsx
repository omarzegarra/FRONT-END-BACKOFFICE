import { CronogramasMainContainer } from 'modules/operaciones/modules/cronogramas/ui/CronogramasMainContainer';
import { Suspense } from 'react';

const SimularCronogramasPage = () => {
    return (
        <Suspense>
            <CronogramasMainContainer />
        </Suspense>
    );
};

export default SimularCronogramasPage;