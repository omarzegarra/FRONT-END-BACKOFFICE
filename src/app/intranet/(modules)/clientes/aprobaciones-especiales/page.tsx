import { MainSpecialApprovalValues } from "modules/customer-approval/modules/management-approval/components/TableMainSpecialApproval/MainSpecialApprovalValues";
import { ComplianceManagement } from "modules/customer-registration/modules/compliance-management/ComplianceManagement";
import { Suspense } from "react";

export default function GestionCompliancePage() {
  return (
    <Suspense>
      <MainSpecialApprovalValues />
    </Suspense>
  );
}