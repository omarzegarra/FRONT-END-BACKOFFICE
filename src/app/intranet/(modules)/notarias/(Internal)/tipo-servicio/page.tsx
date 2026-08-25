import { TipoServicioMain } from "modules/notarias-proveedores/components/tipo-servicio/TipoServicioMain";
import { Suspense } from "react";

export default function TipoServicioPage() {
  return (
    <Suspense>
      <TipoServicioMain />
    </Suspense>
  );
}
