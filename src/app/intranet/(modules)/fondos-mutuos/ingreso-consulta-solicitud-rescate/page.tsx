import { RedemptionsFlowLayout } from "modules/mutual-funds/modules/redemptions/layout/RedemptionsFlowLayout";
import { Suspense } from "react";

export default function IngresoConsultaSolicitudRescatePage() {
  return (
    <Suspense>
      <RedemptionsFlowLayout profile='F' />
    </Suspense>
  );
}
