import { ExtraCardData } from "modules/customer-registration/registration-card/natural-person/modules/extra-card-data/ExtraCardData";
import { Suspense } from "react";

export default function DatosExtraFichaPage() {
  return (
    <Suspense>
      <ExtraCardData />
    </Suspense>
  );
}
