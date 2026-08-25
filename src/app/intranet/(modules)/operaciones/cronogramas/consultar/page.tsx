import { CronogramasMainContainer } from 'modules/operaciones/modules/cronogramas/ui/CronogramasMainContainer';
import { Suspense } from 'react';

const ConsultarCronogramasPage = () => {
    return (
        <Suspense>
            <CronogramasMainContainer />
        </Suspense>
    );
};

export default ConsultarCronogramasPage;