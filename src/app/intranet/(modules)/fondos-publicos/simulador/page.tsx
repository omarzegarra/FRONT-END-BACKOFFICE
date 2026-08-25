import { SimulatorLayout } from "modules/public-funds/modules/simulator/layout/SimulatorLayout";
import { Suspense } from "react";

export default function SimulatorPage() {
  return (
    <Suspense>
      <SimulatorLayout />
    </Suspense>
  );
}