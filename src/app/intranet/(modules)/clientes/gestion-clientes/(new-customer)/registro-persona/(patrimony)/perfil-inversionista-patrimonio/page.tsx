import { InvestorProfileContainer } from "modules/customer-registration/registration-card/patrimony/modules/investor-profile/InvestorProfileContainer";
import { Suspense } from "react";

export default function PerfilInversionistaPatrimonioPage() {
  return (
    <Suspense>
      <InvestorProfileContainer />
    </Suspense>
  );
}
