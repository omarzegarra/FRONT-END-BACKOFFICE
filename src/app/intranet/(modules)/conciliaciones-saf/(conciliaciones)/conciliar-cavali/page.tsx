import { ConciliarCavaliLayout } from "modules/conciliations-saf/conciliation-cavali/layout/ConciliarCavaliLayout";
import { Suspense } from "react";

export default function ConciliarCavaliPage() {
  return (
    <Suspense>
      <ConciliarCavaliLayout />
    </Suspense>
  );
}
