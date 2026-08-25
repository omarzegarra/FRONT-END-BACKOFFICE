import { SolicitudesMain } from "modules/notarias-proveedores/components/solicitudes/SolicitudesMain";
import { Suspense } from "react";

export default function ListaSolicitudesPage() {
  return (
    <Suspense>
      <SolicitudesMain />
    </Suspense>
  );
}
