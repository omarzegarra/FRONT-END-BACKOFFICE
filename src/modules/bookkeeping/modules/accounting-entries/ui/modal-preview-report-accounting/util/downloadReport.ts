import { ReportKey } from "../ModalPreviewReportAccounting";
import { AccountingContext } from "../types/accounting";
import { REPORT_EXECUTORS } from "./reportExecutors";
import { safeExecuteReport } from "./safeExecuteReport";

export const downloadExcelReport = async (
  reportKey: ReportKey,
  context: AccountingContext,
  setLoader: (v: boolean) => void
) => {
  setLoader(true);

  try {
    const executor = REPORT_EXECUTORS[reportKey];

    if (!executor) {
      throw new Error(`Reporte no soportado: ${reportKey}`);
    }

    await safeExecuteReport(
      `Generar ${reportKey}`,
      () => executor(context)
    );
  } finally {
    setLoader(false);
  }
};