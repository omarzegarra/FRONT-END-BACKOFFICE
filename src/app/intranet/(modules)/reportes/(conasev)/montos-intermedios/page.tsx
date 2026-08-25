import { IntermediateAmounts } from "modules/conasev/modules/IntermediateAmounts/IntermediateAmounts";
import { Suspense } from "react";

export default function MontosIntermediosPage() {
  return (
    <Suspense>
      <IntermediateAmounts/>
    </Suspense>
  );
}