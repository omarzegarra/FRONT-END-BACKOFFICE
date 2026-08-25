import { CardManagement } from "modules/customer-registration/modules/card-management/CardManagement";
import { Suspense } from "react";

export default function RegistroFichaPage() {
  return (
    <Suspense>
      <CardManagement />
    </Suspense>
  );
}
