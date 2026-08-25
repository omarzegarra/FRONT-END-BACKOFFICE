import { PuntosAgendaLayout } from 'modules/asambleas-saf/modules/puntos-agenda/layout/PuntosAgendaLayout';
import { Suspense } from 'react';

const PuntosAgendaPage = () => {
    return (
        <Suspense>
            <PuntosAgendaLayout />
        </Suspense>
    );
};

export default PuntosAgendaPage;
