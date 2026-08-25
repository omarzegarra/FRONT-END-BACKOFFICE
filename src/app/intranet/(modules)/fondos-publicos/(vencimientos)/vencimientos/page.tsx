import { PROFILES_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const/profile.const";
import { ClientFundExpLayout } from "modules/public-funds/modules/clients-fund-expiration/layout/ClientFundExpLayout";
import { Suspense } from "react";

export default function FundExpirationPage() {
  return (
    <Suspense>
      <ClientFundExpLayout profile={PROFILES_FUNDEXPIRATION.COMMERCIAL} />
    </Suspense>
  );
}