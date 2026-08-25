import { VistaPagoPage } from "modules/notarias-proveedores/components/confirmar-pago/modals/VistaPagoPage";
import { Suspense } from "react";

export default function VistaPagoAprobacionRoute() {
  return (
    <Suspense>
      <VistaPagoPage />
    </Suspense>
  );
}
