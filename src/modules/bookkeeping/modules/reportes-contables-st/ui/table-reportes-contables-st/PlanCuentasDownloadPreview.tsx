import { useLoaderStore } from "@global/store/loader/useLoader";
import { ReportKey } from "../../const";
import { downloadPlanCuentasComparativoCierreReport, downloadPlanCuentasEstadoReport, downloadPlanCuentasEstructuraJerarquicaReport, downloadPlanCuentasReporte, downloadPlanCuentasResumenCuentaMayorReport, downloadPlanCuentasSaldoCeroReport, downloadPlanCuentasSaldosMensualesReport, downloadPlanCuentasTipoReport } from "modules/bookkeeping/modules/plan-cuentas/service/plan-cuentas.service";
import { downloadFile } from "@global/utils/donwloadFile.util";

interface Props {
    reportKey: ReportKey;
    patrimonio: string;
    label: string;
}

export const PlanCuentasDownloadPreview = ({
    reportKey, patrimonio, label
}: Props) => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const handleDownload = async (format: 'pdf' | 'excel') => {
        setLoader(true);
        try {
            const base = { patrimonio, zona: '1', format };
            let result: { data: Blob; headers: Record<string, string> };

            switch (reportKey) {
                  case 'PC_TIPO':
                      result = await downloadPlanCuentasTipoReport({ ...base, tipo: 'TODAS' });
                      break;
                  case 'PC_RESUMEN':
                      result = await downloadPlanCuentasResumenCuentaMayorReport({ ...base, nivel: 2 });
                      break;
                  case 'PC_PLAN':
                      result = await downloadPlanCuentasReporte(base);
                      break;
                  case 'PC_ESTRUCTURA':
                      result = await downloadPlanCuentasEstructuraJerarquicaReport(base);
                      break;
                  case 'PC_SALDO_CERO':
                      result = await downloadPlanCuentasSaldoCeroReport({ ...base, soloMovimiento: false });
                      break;
                  case 'PC_ESTADO':
                      result = await downloadPlanCuentasEstadoReport({ ...base, estado: 'TODAS' });
                      break;
                  case 'PC_SALDOS_MENSUALES':
                      result = await downloadPlanCuentasSaldosMensualesReport(base);
                      break;
                  case 'PC_COMPARATIVO':
                      result = await downloadPlanCuentasComparativoCierreReport({ ...base, soloMovimiento: false });
                      break;
                  default:
                      return;
              }
              await downloadFile(result);
        } catch {
            
        } finally {
            setLoader(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center gap-6 min-h-[420px]">
            <p className="text-lg font-medium text-gray-700">
                { label }
            </p>
            <button 
                onClick={() => handleDownload('pdf')}
                className="px-5 py-2 bg-green-600 hover:bg-red-700 text-white text-sm font-medium rounded"
            >
                Descargar PDF
            </button>
            <button 
                onClick={() => handleDownload('excel')}
                className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded"
            >
                Descargar Excel
            </button>
        </div>
    )
}