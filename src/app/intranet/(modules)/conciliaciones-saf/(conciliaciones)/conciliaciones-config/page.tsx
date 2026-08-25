import { ConciliationConfigLayout } from "modules/conciliations-saf/configuration/layout/ConciliationConfigLayout";
import { Suspense } from "react";

export default function SetupConciliacionesPage() {
  return (
    <Suspense>
      <ConciliationConfigLayout />
    </Suspense>
  );
}