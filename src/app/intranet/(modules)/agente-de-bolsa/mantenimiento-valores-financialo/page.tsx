
import { TraspasoFinancialo } from "modules/values/modules/traspaso-financialo/TraspasoFinancialo";
import { Suspense } from "react";

export default function CartaInstruccionPage() {
  return (
    <Suspense>
      <TraspasoFinancialo />
    </Suspense>
  );
}
