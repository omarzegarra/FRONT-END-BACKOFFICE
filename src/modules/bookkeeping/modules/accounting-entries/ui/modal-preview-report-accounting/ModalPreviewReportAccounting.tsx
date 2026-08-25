import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useEffect, useState } from "react";
import { LibroDiarioPreview } from "./LibroDiarioPreview";
import { LibroMayorPreview } from "./LibroMayorPreview";
import { LibroCajaPreview } from "./LibroCajaPreview";
import { IndiceLibroMayorPreview } from "./IndiceLibroMayorPreview";
import { IndiceCajaPreview } from "./IndiceCajaPreview";
import { BalancePreview } from "./BalancePreview";
import { SaldoPreview } from "./SaldoPreview";
import { AccountingContext } from "./types/accounting";
import { downloadExcelReport } from "./util/downloadReport";
import { downloadPreviewPdf } from "./util/downloadIndiceCajaPdf";

export type ReportKey =
  | 'LIBRO_DIARIO'
  | 'LIBRO_MAYOR'
  | 'LIBRO_CAJA'
  | 'IDX_LIBRO_MAYOR'
  | 'IDX_LIBRO_CAJA'
  | 'BAL_COMP_2'
  | 'BAL_COMP_10'
  | 'BAL_ANALITICO_10'
  | 'SALDO_2'
  | 'SALDO_10';

interface ReportItem {
  key: ReportKey;
  label: string; 
  group: string;
}

const REPORTS_CONFIG: ReportItem[] = [
  { key: 'LIBRO_DIARIO', label: 'SCOR407 - Libro Diario', group: 'Libros contables' },
  { key: 'LIBRO_MAYOR', label: 'SCOR409 - Libro Mayor', group: 'Libros contables' },
  { key: 'LIBRO_CAJA', label: 'SCOR429 - Libro Caja y Bancos', group: 'Libros contables' },

  { key: 'IDX_LIBRO_MAYOR', label: 'SCOR409 - Índice Libro Mayor', group: 'Índices' },
  { key: 'IDX_LIBRO_CAJA', label: 'SCOR409 - Índice Libro Caja y Bancos', group: 'Índices' },

  { key: 'BAL_COMP_2', label: 'SCOR133 - Balance de comprobación (2 dígitos)', group: 'Balances' },
  { key: 'BAL_COMP_10', label: 'SCOR131B - Balance de comprobación (10 dígitos)', group: 'Balances' },
  { key: 'BAL_ANALITICO_10', label: 'SCOR137 - Balance de comprobación (10 dígitos)', group: 'Balances' },

  { key: 'SALDO_2', label: 'SCOR140 - Saldos por cuenta en dolares (2 dígitos)', group: 'Saldos' },
  { key: 'SALDO_10', label: 'SCOR141 - Saldos por cuenta en dolares (10 dígitos)', group: 'Saldos' },
];

const PDF_CONFIG: Record<ReportKey, {
  elementId: string;
  filename: string;
  orientation?: 'portrait' | 'landscape';
}> = {
  LIBRO_DIARIO: {
    elementId: 'libro-diario-pdf',
    filename: 'SCOR407_LIBRO_DIARIO.pdf',
    orientation: 'landscape',
  },
  LIBRO_MAYOR: {
    elementId: 'libro-mayor-pdf',
    filename: 'SCOR409_LIBRO_MAYOR.pdf',
    orientation: 'landscape',
  },
  LIBRO_CAJA: {
    elementId: 'libro-caja-pdf',
    filename: 'SCOR429_LIBRO_CAJA.pdf',
    orientation: 'landscape',
  },

  IDX_LIBRO_MAYOR: {
    elementId: 'indice-libro-mayor-pdf',
    filename: 'SCOR409_INDICE_LIBRO_MAYOR.pdf',
    orientation: 'portrait'
  },
  IDX_LIBRO_CAJA: {
    elementId: 'indice-caja-pdf',
    filename: 'SCOR409_INDICE_CAJA.pdf',
    orientation: 'portrait'
  },

  BAL_COMP_2: {
    elementId: 'balance-pdf',
    filename: 'SCOR133_BALANCE_2.pdf',
    orientation: 'landscape',
  },
  BAL_COMP_10: {
    elementId: 'balance-pdf',
    filename: 'SCOR131B_BALANCE_10.pdf',
    orientation: 'landscape',
  },
  BAL_ANALITICO_10: {
    elementId: 'balance-pdf',
    filename: 'SCOR137_BALANCE_ANALITICO.pdf',
    orientation: 'landscape',
  },

  SALDO_2: {
    elementId: 'saldo-pdf',
    filename: 'SCOR140_SALDOS_2.pdf',
    orientation: 'landscape',
  },
  SALDO_10: {
    elementId: 'saldo-pdf',
    filename: 'SCOR141_SALDOS_10.pdf',
    orientation: 'landscape',
  },
};

interface Props {
  open: boolean;
  onClose: () => void;
  context: AccountingContext | null;
}

export const ModalPreviewReportAccounting = ({
  open,
  onClose,
  context,
}: Props) => {
  const [selectedReport, setSelectedReport] = useState<ReportKey>('LIBRO_DIARIO');
  const [isLoading, setLoader] = useState(false);

  const groupedReports = REPORTS_CONFIG.reduce<Record<string, ReportItem[]>>(
    (acc, item) => {
      acc[item.group] = acc[item.group] || [];
      acc[item.group].push(item);
      return acc;
    },
    {}
  );

  const renderPreview = () => {
    switch (selectedReport) {
      case 'LIBRO_DIARIO':
        return <LibroDiarioPreview context={context} />;
      case 'LIBRO_MAYOR':
        return <LibroMayorPreview context={context} />;
      case 'LIBRO_CAJA':
        return <LibroCajaPreview context={context} />;

      case 'IDX_LIBRO_MAYOR':
        return <IndiceLibroMayorPreview context={context} />;
      case 'IDX_LIBRO_CAJA':
        return <IndiceCajaPreview context={context} />;

      case 'BAL_COMP_2':
      case 'BAL_COMP_10':
      case 'BAL_ANALITICO_10':
        return <BalancePreview type={selectedReport} context={context} />;

      case 'SALDO_2':
      case 'SALDO_10':
        return <SaldoPreview type={selectedReport} context={context} />;

      default:
        return null;
    }
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      width="1350px"
      className="!p-8 lg:max-h-none"
    >
      <div className="flex flex-col gap-6 max-h-[calc(100vh-64px)]">

        <h3 className="text-xl lg:text-3xl font-medium">
          Previsualización de Reportes
        </h3>

        <div className="grid grid-cols-12 gap-6 flex-1 overflow-hidden">

          <aside className="col-span-3 border-r pr-4 overflow-y-auto">
            {Object.entries(groupedReports).map(([group, items]) => (
              <div key={group} className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                  {group}
                </p>

                <ul className="flex flex-col gap-1">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      onClick={() => setSelectedReport(item.key)}
                      className={`cursor-pointer px-3 py-2 rounded text-sm transition-colors ${
                        selectedReport === item.key
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <section className="col-span-9 overflow-y-auto">
            <div className="border rounded-lg p-4 bg-white min-h-[420px]">
              {renderPreview()}
            </div>
          </section>
        </div>

        <footer className="flex justify-end gap-4 pt-4 border-t">
          <button
            className="btn-success px-6 h-12 rounded"
            disabled={isLoading}
            onClick={() =>
              context &&
              downloadExcelReport(selectedReport, context, setLoader)
            }
          >
            {isLoading ? 'Generando...' : 'Generar Excel'}
          </button>

          <button
            className="btn-danger px-6 h-12 rounded"
            onClick={() => {
              const cfg = PDF_CONFIG[selectedReport];
              if (!cfg) return;

              downloadPreviewPdf(cfg);
            }}
          >
            Generar PDF
          </button>
        </footer>
      </div>
    </CustomModal>
  );
};