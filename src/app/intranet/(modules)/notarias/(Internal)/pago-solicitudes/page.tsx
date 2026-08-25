import { PagosMasivosMain } from "modules/notarias-proveedores/components/pagos-masivos/PagosMasivosMain";
import { Suspense } from "react";

export default function PagoSolicitudesPage() {
  return (
    <Suspense>
      <PagosMasivosMain />
    </Suspense>
  );
}
