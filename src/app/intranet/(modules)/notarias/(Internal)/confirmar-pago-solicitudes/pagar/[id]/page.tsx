import { PagarSolicitudPage } from "modules/notarias-proveedores/components/confirmar-pago/modals/PagarSolicitudPage";
import { Suspense } from "react";

export default function PagarSolicitudRoute() {
  return (
    <Suspense>
      <PagarSolicitudPage />
    </Suspense>
  );
}
