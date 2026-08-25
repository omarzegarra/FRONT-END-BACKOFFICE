import { useReportesContablesSTTable } from "./useReportesContablesSTTable";
import { LibroDiarioPreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/LibroDiarioPreview";
import LibroMayorPreview from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/LibroMayorPreview";
import LibroCajaPreview from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/LibroCajaPreview";
import { IndiceLibroMayorPreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/IndiceLibroMayorPreview";
import { IndiceCajaPreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/IndiceCajaPreview";
import { BalancePreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/BalancePreview";
import { SaldoPreview } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/SaldoPreview";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { REPORTS_CONFIG } from "../../const";
import { PlanCuentasDownloadPreview } from "./PlanCuentasDownloadPreview";
import { LibroDiarioPreviewST } from "../previews/LibroDiarioPreviewST";
import LibroMayorPreviewST from "../previews/LibroMayorPreviewST";
import LibroCajaPreviewST from "../previews/LibroCajaPreviewST";
import { BalancePreviewST } from "../previews/BalancePreviewST";
import { SaldoPreviewST } from "../previews/SaldoPreviewST";

export const ReportesContablesSTTable = () => {

    const {
        groupedReports,
        selectedReport,
        setSelectedReport,
        context,
        patrimonio
    } = useReportesContablesSTTable();

    const renderPreview = () => {

        switch (selectedReport) {
          case 'LIBRO_DIARIO':
            return <LibroDiarioPreviewST context={context} />;
          case 'LIBRO_MAYOR':
            return <LibroMayorPreviewST context={context} />;
          case 'LIBRO_CAJA':
            return <LibroCajaPreviewST context={context} />;
    
          case 'IDX_LIBRO_MAYOR':
            return <IndiceLibroMayorPreview context={context} />;
          case 'IDX_LIBRO_CAJA':
            return <IndiceCajaPreview context={context} />;
    
          case 'BAL_COMP_2':
          case 'BAL_COMP_10':
          case 'BAL_ANALITICO_10':
            return <BalancePreviewST type={selectedReport} context={context} />;
    
          case 'SALDO_2':
          case 'SALDO_10':
            return <SaldoPreviewST type={selectedReport} context={context} />;

          case 'PC_TIPO':
          case 'PC_RESUMEN':
          case 'PC_PLAN':
          case 'PC_ESTRUCTURA':
          case 'PC_SALDO_CERO':
          case 'PC_ESTADO':
          case 'PC_SALDOS_MENSUALES':
          case 'PC_COMPARATIVO': {
              const item = REPORTS_CONFIG.find(r => r.key === selectedReport);
              return (
                  <PlanCuentasDownloadPreview
                      reportKey={selectedReport}
                      patrimonio={patrimonio}
                      label={item?.label ?? selectedReport}
                  />
              );
          }
    
          default:
            return null;
        }
      };

    return (
      <div className="flex flex-col gap-6">

          {!context ? (
              <TemplateReadySearch
                  title="Selecciona un reporte"
                  desc="Aplica los filtros y haz clic en Buscar para previsualizar el reporte."
              />
          ) : (
              <>
                  <h3 className="text-xl lg:text-3xl font-medium">
                      Previsualización de Reportes
                  </h3>

                  <div className="grid grid-cols-12 gap-6 flex-1 overflow-hidden">
                      <aside className="col-span-3 border-r pr-4 overflow-y-auto">
                          { Object.entries(groupedReports).map(([group, items]) => (
                              <div className="mb-6" key={group}>
                                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                                      { group }
                                  </p>
                                  <ul className="flex flex-col gap-1">
                                      { items.map((item) => (
                                          <li
                                              key={item.key}
                                              onClick={() => setSelectedReport(item.key)}
                                              className={`cursor-pointer px-3 py-2 rounded text-sm transition-colors ${
                                                  selectedReport === item.key? 'bg-blue-100 text-blue-700 font-medium': 'hover:bg-gray-100 text-gray-700'
                                              }`}
                                          >
                                              { item.label }
                                          </li>
                                      ))}
                                  </ul>
                              </div>
                          ))}
                      </aside>

                      <section className="col-span-9 overflow-y-auto">
                          <div className="border rounded-lg p-4 bg-white min-h-[420px]">
                              { renderPreview() }
                          </div>
                      </section>
                  </div>
              </>
          )}

      </div>
    );
};