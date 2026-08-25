import { RegistroSolicitud } from "modules/public-funds/modules/register-request/ui/RegistroSolicitud";
import { Suspense } from "react";

export default function RegistroSolicitudPage() {
  return (
    <Suspense>
      <RegistroSolicitud />
    </Suspense>
  );
}