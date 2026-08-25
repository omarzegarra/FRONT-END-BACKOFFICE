import { RedemptionsFlowLayout } from "modules/mutual-funds/modules/redemptions/layout/RedemptionsFlowLayout";
import { Suspense } from "react";

export default function AprobacionOperacionesPage() {
  return (
    <Suspense>
      <RedemptionsFlowLayout profile='O' />
    </Suspense>
  );
}
