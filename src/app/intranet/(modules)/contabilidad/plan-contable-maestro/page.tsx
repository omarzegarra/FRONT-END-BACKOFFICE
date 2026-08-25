import { PlanContableMaestroContainer } from "modules/bookkeeping/modules/plan-contable-maestro/ui/PlanContableMaestroContainer";
import { Suspense } from "react";

const PlanContableMaestroPage = () => {
  return (
    <Suspense>
        <PlanContableMaestroContainer />
    </Suspense>
  );
};

export default PlanContableMaestroPage;