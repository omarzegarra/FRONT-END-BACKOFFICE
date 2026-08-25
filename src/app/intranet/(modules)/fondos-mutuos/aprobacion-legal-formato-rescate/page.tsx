import { RedemptionsFlowLayout } from "modules/mutual-funds/modules/redemptions/layout/RedemptionsFlowLayout";
import { Suspense } from "react";

export default function AprobacionLegalFormatoRescatePage() {
  return (
    <Suspense>
      <RedemptionsFlowLayout profile='L' />
    </Suspense>
  );
}
