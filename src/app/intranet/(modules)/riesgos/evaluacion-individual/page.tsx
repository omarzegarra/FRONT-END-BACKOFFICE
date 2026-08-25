import { IndividualEvaluation } from "modules/risk/modules/individual-evaluation/ui/IndividualEvaluation";
import { Suspense } from "react";

export default function EvaluacionIndividualPage() {
  return (
    <Suspense>
      <IndividualEvaluation />
    </Suspense>
  );
}
