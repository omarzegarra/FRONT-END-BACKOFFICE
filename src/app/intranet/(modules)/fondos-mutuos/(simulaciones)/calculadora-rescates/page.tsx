import { RedemptionCalculatorLayout } from 'modules/mutual-funds/modules/calculator/layout/RedemptionCalculatorLayout';
import { Suspense } from 'react';

const CalculadoraRescatePage = () => {
    return (
        <Suspense>
            <RedemptionCalculatorLayout />
        </Suspense>
    );
};

export default CalculadoraRescatePage;
