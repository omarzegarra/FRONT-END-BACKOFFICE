import { MainCalendarLayout } from 'modules/asambleas-saf/modules/main-calendar/layout/MainCalendarLayout';
import { Suspense } from 'react';

const MainCalendarPage = () => {
    return (
        <Suspense>
            <MainCalendarLayout />
        </Suspense>
    );
};

export default MainCalendarPage;
