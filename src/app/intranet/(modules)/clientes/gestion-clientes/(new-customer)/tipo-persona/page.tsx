import { PersonTypeBox } from "modules/customer-registration/registration-card/person-type/PersonTypeBox";
import { Suspense } from "react";

export default function TipoPersonaPage() {
  return (
    <Suspense>
      <PersonTypeBox />
    </Suspense>
  );
}