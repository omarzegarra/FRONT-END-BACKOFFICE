import { RegisterOrdersLayout } from "modules/order-registration/modules/register-orders/layout/RegisterOrdersLayout";
import { Suspense } from "react";

export default function RegistrarOrdenesPage() {
  return (
    <Suspense>
      <RegisterOrdersLayout/>
    </Suspense>
  );
}