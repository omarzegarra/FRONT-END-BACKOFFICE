import { BoardApprovalLayout } from "modules/order-registration/modules/table-approval/layout/BoardApprovalLayout";
import { Suspense } from "react";

export default function AprobacionMesaPage() {
  return (
    <Suspense>
      <BoardApprovalLayout/>
    </Suspense>
  );
}