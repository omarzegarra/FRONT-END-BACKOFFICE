import { Adjustment } from "modules/currencies/adjustment/ui/Adjustment";
import { Suspense } from "react";

const AdjustmentPage = () => {
  return (
    <Suspense>
      <Adjustment />
    </Suspense>
  );
};

export default AdjustmentPage;
