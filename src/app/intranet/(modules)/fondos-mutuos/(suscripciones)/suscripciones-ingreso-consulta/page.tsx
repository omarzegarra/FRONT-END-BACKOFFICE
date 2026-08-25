import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { FMSubscriptionLayout } from "modules/mutual-funds/modules/subscription/layout/FMSubscriptionLayout";
import { Suspense } from "react";

export default function FMingresoConsultaPage() {
  return (
    <Suspense>
      <FMSubscriptionLayout perfil={Perfiles.FUNCIONARIO}/>
    </Suspense>
  );
}