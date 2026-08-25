import { SolicitudPagoMain } from "modules/notarias-proveedores/components/solicitud-pago/SolicitudPagoMain";
import { Suspense } from "react";

export default function SolicitudPagoPage() {
  return (
    <Suspense>
      <SolicitudPagoMain />
    </Suspense>
  );
}
