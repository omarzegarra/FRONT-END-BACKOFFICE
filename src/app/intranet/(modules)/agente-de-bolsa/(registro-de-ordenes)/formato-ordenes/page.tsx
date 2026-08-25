import { OrderFormat } from "modules/order-registration/modules/order-format/ui/OrderFormat";
import { Suspense } from "react";

export default function FormatoOrdenesPage() {
  return (
    <Suspense>
      <OrderFormat/>
    </Suspense>
  );
}