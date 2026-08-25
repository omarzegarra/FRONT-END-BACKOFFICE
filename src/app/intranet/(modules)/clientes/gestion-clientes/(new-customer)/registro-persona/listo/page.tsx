import { EndRegister } from "modules/customer-registration/components/EndRegister";
import { Suspense } from "react";

export default function ListoRegisterPage() {
  return (
    <Suspense>
      <EndRegister />
    </Suspense>
  );
}
