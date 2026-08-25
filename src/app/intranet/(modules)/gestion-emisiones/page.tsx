import { Welcome } from "modules/navigation/components/Welcome/Welcome";
import { Suspense } from "react";

export default function GestionEmisionesWelcomePage() {
  return (
    <Suspense>
      <Welcome />
    </Suspense>
  );
}
