import { Perfiles } from "modules/public-funds/interfaces/public-funds.interface";
import { SubscriptionsLayout } from "modules/public-funds/modules/subscription/layout/SubscriptionLayout";
import { Suspense } from "react";

export default function AprobacionTesoreriaPage() {
  return (
    <Suspense>
      <SubscriptionsLayout perfil={Perfiles.TESORERIA}/>
    </Suspense>
  );
}