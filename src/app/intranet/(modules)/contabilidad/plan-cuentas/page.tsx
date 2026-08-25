import { PlanCuentasContainer } from "modules/bookkeeping/modules/plan-cuentas/PlanCuentasContainer";
import { Suspense } from "react";

const PlanCuentasPage = () => {
  return (
    <Suspense>
        <PlanCuentasContainer />
    </Suspense>
  );
};

export default PlanCuentasPage;