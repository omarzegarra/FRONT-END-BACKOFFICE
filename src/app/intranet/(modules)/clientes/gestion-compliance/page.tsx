import { ComplianceManagement } from "modules/customer-registration/modules/compliance-management/ComplianceManagement";
import { Suspense } from "react";

export default function GestionCompliancePage() {
  return (
    <Suspense>
      <ComplianceManagement/>
    </Suspense>
  );
}
