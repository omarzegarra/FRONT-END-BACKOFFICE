import { NaturalInvestorProfile } from "modules/customer-registration/registration-card/natural-person/modules/investor-profile/NaturalInvestorProfile";
import { Suspense } from "react";

export default function PerfilInversionistaPage() {
  return (
    <Suspense>
      <NaturalInvestorProfile/>
    </Suspense>
  );
}