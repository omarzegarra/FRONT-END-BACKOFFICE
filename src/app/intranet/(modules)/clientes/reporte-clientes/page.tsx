"use client";

import { ReportClients } from "modules/customer-registration/modules/report-management/modules/report-clients/ReportClients";
import { Suspense } from "react";

export default function ReportesClientesPage() {
  return (
    <Suspense>
      <ReportClients />
    </Suspense>
  );
}
