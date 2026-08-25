import { SetupFundLayout } from "modules/public-funds/modules/administrator/layout/SetupFundLayout";
import { Suspense } from "react";

export default function SetupFundPage() {
  return (
    <Suspense>
      <SetupFundLayout />
    </Suspense>
  );
}