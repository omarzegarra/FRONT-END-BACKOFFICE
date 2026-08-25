import { TransactionLayout } from "modules/asset-management/modules/transaction-maintenance/ui/layout/TransactionLayout";
import { Suspense } from "react";

export default function MantenimientoTransaccionPage() {
  return (
    <Suspense>
      <TransactionLayout />
    </Suspense>
  );
}
