import { AprobacionDetailPage } from "modules/notarias-proveedores/components/aprobacion-solicitudes/detail/AprobacionDetailPage";
import { Suspense } from "react";

export default function ConfirmarPagoDetalleRoute() {
  return (
    <Suspense>
      <AprobacionDetailPage readOnly />
    </Suspense>
  );
}
