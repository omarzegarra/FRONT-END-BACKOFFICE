'use client';

import { SaldoReportType } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/hooks/useSaldoPreview";
import { AccountingContext } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { useSaldoPreviewST } from "../../hooks/useSaldoPreviewST";
import { PreviewSkeleton } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/PreviewSkeleton";
import { mapSaldoResponseToRows, SaldoCuentaRow } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/saldo.mapper";
import { TituloResumen } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/TituloResumen";
import { formatNum } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/util/formatNum";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getReportSaldoCuentaDolares2DigitosExportUrl, getReportSaldoCuentasDolares10DigitosExportUrl } from "modules/bookkeeping/modules/accounting-entries/services/accounting-entries.service";
import { downloadPreviewPdf } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/util/downloadIndiceCajaPdf";

interface SaldoPreviewSTProps {
    context: AccountingContext | null;
    type: SaldoReportType;
}

export const SaldoPreviewST = ({ context, type }: SaldoPreviewSTProps) => {
    const { data, isLoading, isError } = useSaldoPreviewST(context, type);
    const setLoader = useLoaderStore((state) => state.setLoader);

    if (isLoading) return <PreviewSkeleton />;

    if (isError || !data) {
        return <div className="text-red-500 text-sm">No se pudo cargar la previsualización de Saldos.</div>;
    }

    const is2Digitos = type === 'SALDO_2';
    const is10Digitos = type === 'SALDO_10';

    let title = "";
    if (is2Digitos)  title = "SCOR140 SALDOS DE CUENTAS EN DOLARES A 2 DIGITOS AL: " + context?.periodo;
    if (is10Digitos) title = "SCOR141 SALDOS DE CUENTAS EN DOLARES A 10 DIGITOS AL: " + context?.periodo;

    const rows = mapSaldoResponseToRows(data as any);

    const handleExcel = async () => {
        if (!context) return;
        setLoader(true);
        try {
            if (type === 'SALDO_2') {
                await getReportSaldoCuentaDolares2DigitosExportUrl({ companyCode: context.companyCode, periodo: context.periodo });
            } else {
                await getReportSaldoCuentasDolares10DigitosExportUrl({ companyCode: context.companyCode, periodo: context.periodo });
            }
        } finally {
            setLoader(false);
        }
    };

    const pdfFilename = type === 'SALDO_2' ? 'SCOR140_SALDOS_2.pdf' : 'SCOR141_SALDOS_10.pdf';

    return (
        <div className="flex flex-col gap-4" id="saldo-pdf">
            <div className="flex justify-end gap-3 mb-3">
                <button onClick={handleExcel} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded">
                    Descargar Excel
                </button>
                <button
                    onClick={() => downloadPreviewPdf({ elementId: 'saldo-pdf', filename: pdfFilename, orientation: 'landscape' })}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded"
                >
                    Descargar PDF
                </button>
            </div>
            <TituloResumen nomEmpresa={context.companyName} tituloReporte={title} />
            <SaldoCuentasTableST cuentas={rows} />
        </div>
    );
};

const SaldoCuentasTableST = ({ cuentas }: { cuentas: SaldoCuentaRow[] }) => {
    const totals = cuentas.reduce(
        (acc, c) => {
            acc.saldoApertura += Number(c.saldoApertura) || 0;
            acc.saldoDebe += Number(c.saldoDebe) || 0;
            acc.saldoHaber += Number(c.saldoHaber) || 0;
            acc.saldoCierre += Number(c.saldoCierre) || 0;
            return acc;
        },
        { saldoApertura: 0, saldoDebe: 0, saldoHaber: 0, saldoCierre: 0 }
    );

    return (
        <div className="border rounded overflow-x-auto">
            <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-gray-600">
                    <tr>
                        <th rowSpan={2} className="px-3 py-2 text-left">NRO.CUENTA</th>
                        <th rowSpan={2} className="px-3 py-2 text-left">NOMBRE DE LA CUENTA</th>
                        <th rowSpan={2} className="px-3 py-2 text-right">SALDO APERTURA</th>
                        <th colSpan={2} className="px-3 py-2 text-center">MOVIMIENTOS DEL MES</th>
                        <th rowSpan={2} className="px-3 py-2 text-right">SALDO AL CIERRE</th>
                    </tr>
                    <tr>
                        <th className="px-2 py-1 text-right">DEBE</th>
                        <th className="px-2 py-1 text-right">HABER</th>
                    </tr>
                </thead>
                <tbody>
                    {cuentas.map((c) => (
                        <tr key={c.cuenta} className="border-t page-break-avoid">
                            <td className="px-3 py-2 font-mono text-gray-800">{c.cuenta}</td>
                            <td className="px-3 py-2 text-gray-800">{c.nombre}</td>
                            <td className="px-3 py-2 text-right text-gray-800">{formatNum(c.saldoApertura)}</td>
                            <td className="px-3 py-2 text-right text-gray-800">{formatNum(c.saldoDebe)}</td>
                            <td className="px-3 py-2 text-right text-gray-800">{formatNum(c.saldoHaber)}</td>
                            <td className="px-3 py-2 text-right text-gray-800">{formatNum(c.saldoCierre)}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot className="bg-gray-100 font-semibold border-t text-gray-800">
                    <tr className="page-break-avoid">
                        <td colSpan={2} className="px-3 py-2 text-right">TOTAL</td>
                        <td className="px-3 py-2 text-right">{formatNum(totals.saldoApertura)}</td>
                        <td className="px-3 py-2 text-right">{formatNum(totals.saldoDebe)}</td>
                        <td className="px-3 py-2 text-right">{formatNum(totals.saldoHaber)}</td>
                        <td className="px-3 py-2 text-right">{formatNum(totals.saldoCierre)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
};