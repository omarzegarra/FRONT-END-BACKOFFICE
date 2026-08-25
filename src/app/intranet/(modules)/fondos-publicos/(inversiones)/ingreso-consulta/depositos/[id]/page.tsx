import { DepositosSolicitud } from "modules/public-funds/modules/depositos-solicitud/ui/DepositosSolicitud";
import { Suspense } from "react";

export default function DepositosSolicitudPage() {
  return (
    <Suspense>
      <DepositosSolicitud />
    </Suspense>
  )
}
