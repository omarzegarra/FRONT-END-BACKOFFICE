import { IdentityDocument } from "modules/customer-registration/registration-card/natural-person/modules/identity-document/IdentityDocument";
import { Suspense } from "react";

export default function DocumentoIdentidadPage() {
  return (
    <Suspense>
      <IdentityDocument/>
    </Suspense>
  );
}