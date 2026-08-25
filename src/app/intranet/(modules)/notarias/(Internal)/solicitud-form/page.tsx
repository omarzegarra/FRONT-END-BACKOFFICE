import { SolicitudFormMain } from "modules/notarias-proveedores/components/solicitud-form/SolicitudFormMain";
import { Suspense } from "react";

export default function SolicitudFormPage() {
  return (
    <Suspense>
      <SolicitudFormMain />
    </Suspense>
  );
}
