import { FundExpLayout } from "modules/public-funds/modules/adm-fund-expiration/layout/FundExpLayout";
import { Suspense } from "react";

export default function FundExpirationConfigPage() {
  return (
    <Suspense>
      <FundExpLayout />
    </Suspense>
  );
}