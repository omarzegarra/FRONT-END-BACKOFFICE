import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";

export default function BAMPage() {
  return (
    <Suspense>
      <Welcome title="Conciliaciones" />
    </Suspense>
  );
}
