import { OrderViewerLayout } from "modules/order-registration/modules/order-viewer/layout/OrderViewerLayout";
import { Suspense } from "react";

export default function VisorOrdenesPage() {
  return (
    <Suspense>
      <OrderViewerLayout/>
    </Suspense>
  );
}