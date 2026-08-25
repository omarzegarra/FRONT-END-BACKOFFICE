import { TransferenciaContablePage } from 'modules/factoring/modules/transferencia-contable/ui/TransferenciaContablePage';
import { Suspense } from 'react';

const TransferenciaContableRoute = () => {
  return (
    <Suspense>
      <TransferenciaContablePage />
    </Suspense>
  );
};

export default TransferenciaContableRoute;
