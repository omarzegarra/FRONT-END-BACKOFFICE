import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";

export default function ReportePage() {
  return (
    <Suspense>
      <Welcome />
    </Suspense>
  );
}
