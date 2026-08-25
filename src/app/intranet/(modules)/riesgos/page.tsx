import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";

export default function RiesgosPage() {
  return (
    <Suspense>
      <Welcome />
    </Suspense>
  );
}
