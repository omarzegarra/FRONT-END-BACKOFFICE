import { IdentificationData } from "modules/customer-registration/registration-card/patrimony/modules/identification-data/IdentificationData";
import { Suspense } from "react";

export default function DatosIdentificacionPatrimonioPage() {
  return (
    <Suspense>
      <IdentificationData/>
    </Suspense>
  );
}