import { HistoricalReportContainer } from "modules/monthly-payments/modules/historical-report/HistoricalReportContainer";
import { Suspense } from "react";

const HistoricalReportPage = () => {
  return (
    <Suspense>
      <HistoricalReportContainer />
    </Suspense>
  );
};

export default HistoricalReportPage;
