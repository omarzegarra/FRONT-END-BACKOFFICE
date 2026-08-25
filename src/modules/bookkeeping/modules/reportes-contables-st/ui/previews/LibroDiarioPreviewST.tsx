import { AccountingContext } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { useLibroDiarioPreviewST } from "../../hooks/useLibroDiarioPreviewST";
import { PreviewSkeleton } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/PreviewSkeleton";
import { TituloResumen } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/TituloResumen";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getReportLibroDiarioNumeroDocumentoExportUrl } from "modules/bookkeeping/modules/accounting-entries/services/accounting-entries.service";
import { downloadPreviewPdf } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/util/downloadIndiceCajaPdf";

interface LibroDiarioPreviewSTProps {
    context: AccountingContext | null;
}

export const LibroDiarioPreviewST = ({ context }: LibroDiarioPreviewSTProps) => {
    const { data, isLoading, isError } = useLibroDiarioPreviewST(context);
    const setLoader = useLoaderStore((state) => state.setLoader);

    if (isLoading) {
        return <PreviewSkeleton />;
    }

    if (isError || !data) {
        return (
        <div className="text-red-500 text-sm">
            No se pudo cargar la previsualización del Libro Diario.
        </div>
        );
    }

    const formatNumber = (value: number | string | null | undefined): string => {
        const num = Number(value);
        if (isNaN(num) || num === 0) return "";
        return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        }).format(num);
    };

    const processedData: any[] = [];
    let currentCompro: number | null = null;
    let accDebe = 0;
    let accHaber = 0;
    let totalMesDebe = 0;
    let totalMesHaber = 0;

    const filaAcumAnterior = data.find((row: any) => row.esTotalAcumAnterior);
    const totalAcumAntDebe = filaAcumAnterior ? Number(filaAcumAnterior.montoDebe ?? 0) : 0;
    const totalAcumAntHaber = filaAcumAnterior ? Number(filaAcumAnterior.montoHaber ?? 0) : 0;

    data.forEach((row: any) => {
        if (row.esSeparador || row.esSubtotal || row.esTotalDia) {
            if (row.esSeparador && currentCompro !== null) {
                processedData.push({ _tipo: 'separador-documento' });
                processedData.push({ _tipo: 'subtotal-documento', montoDebe: accDebe, montoHaber: accHaber });
                accDebe = 0;
                accHaber = 0;
                currentCompro = null;
            }
            if (row.esTotalDia) {
                processedData.push({ ...row, _tipo: 'total-dia' });
            }
            return;
        }

        if (currentCompro !== null && row.compro !== currentCompro) {
            processedData.push({ _tipo: 'separador-documento' });
            processedData.push({ _tipo: 'subtotal-documento', montoDebe: accDebe, montoHaber: accHaber });
            accDebe = 0;
            accHaber = 0;
        }

        currentCompro = row.compro;
        const debe = Number(row.montoDebe ?? 0);
        const haber = Number(row.montoHaber ?? 0);
        accDebe += debe;
        accHaber += haber;
        totalMesDebe += debe;
        totalMesHaber += haber;
        processedData.push({ ...row, _tipo: 'movimiento' });
    });

    const totalAcumuladoDebe = totalAcumAntDebe + totalMesDebe;
    const totalAcumuladoHaber = totalAcumAntHaber + totalMesHaber;

    const handleExcel = async () => {
        if (!context) return;
        setLoader(true);
        try {
            await getReportLibroDiarioNumeroDocumentoExportUrl({
                companyCode: context.companyCode,
                periodo: context.periodo
            });
        } finally {
            setLoader(false);
        }
    };

    processedData.push({ _tipo: "total-acum-anterior", montoDebe: totalAcumAntDebe, montoHaber: totalAcumAntHaber });
    processedData.push({ _tipo: 'total-mes', montoDebe: totalMesDebe, montoHaber: totalMesHaber });
    processedData.push({ _tipo: "total-acumulado", montoDebe: totalAcumuladoDebe, montoHaber: totalAcumuladoHaber });

    

    return (
        <div className="flex flex-col gap-4" id="libro-diario-pdf">
            <div className="flex justify-end gap-3 mb-3">
                <button onClick={handleExcel} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded">
                    Descargar Excel
                </button>
                <button
                    onClick={() => downloadPreviewPdf({ elementId: 'libro-diario-pdf', filename: 'SCOR407_LIBRO_DIARIO.pdf', orientation: 'landscape' })}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded"
                >
                    Descargar PDF
                </button>
            </div>
            <TituloResumen
                nomEmpresa={context?.companyName}
                tituloReporte={"SCOR407 LIBRO DIARIO POR NUMERO DE DOCUMENTO DEL: " + context?.periodo}
            />

            <div className="border rounded overflow-x-auto">
                <table className="min-w-full text-sm font-mono">
                    <thead className="bg-gray-100 text-gray-600">
                        <tr>
                            <th className="px-3 py-2 text-left">CUENTA</th>
                            <th className="px-3 py-2 text-right">COMPRB</th>
                            <th className="px-3 py-2 text-right">DOCUM.</th>
                            <th className="px-3 py-2 text-right">CLTE</th>
                            <th className="px-3 py-2 text-right">DIA</th>
                            <th className="px-3 py-2 text-right">MONTO DEBE</th>
                            <th className="px-3 py-2 text-right">MONTO HABER</th>
                            <th className="px-3 py-2 text-right">MONTO $US</th>
                            <th className="px-3 py-2 text-left">TEXTO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {processedData.map((row: any, index: number) => {
                            if (row._tipo === 'separador-documento') {
                                return (
                                    <tr key={`sep-doc-${index}`} className="text-gray-500">
                                        <td className="px-3 py-0" colSpan={5}></td>
                                        <td className="px-3 py-0 text-right">-----------</td>
                                        <td className="px-3 py-0 text-right">-----------</td>
                                        <td className="px-3 py-0" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            if (row._tipo === 'subtotal-documento') {
                                return (
                                    <tr key={`subtotal-doc-${index}`} className="text-gray-900">
                                        <td className="px-3 py-1" colSpan={5}></td>
                                        <td className="px-3 py-1 text-right">{formatNumber(row.montoDebe)}</td>
                                        <td className="px-3 py-1 text-right">{formatNumber(row.montoHaber)}</td>
                                        <td className="px-3 py-1" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            if (row._tipo === 'total-dia') {
                                return (
                                    <tr key={`total-dia-${index}`} className="text-gray-900">
                                        <td className="px-3 py-1" colSpan={2}></td>
                                        <td className="px-3 py-1 text-left" colSpan={3}>TOTAL POR DIA ===&gt;</td>
                                        <td className="px-3 py-1 text-right">{formatNumber(row.montoDebe)}</td>
                                        <td className="px-3 py-1 text-right">{formatNumber(row.montoHaber)}</td>
                                        <td className="px-3 py-1" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            if (row._tipo === "total-acum-anterior") {
                                return (
                                    <tr key={`total-acum-ant-${index}`} className="bg-gray-100 font-semibold text-gray-900">
                                        <td className="px-3 py-2" colSpan={2}></td>
                                        <td className="px-3 py-2 text-left" colSpan={3}>TOTAL MVTO ACUM. ANT ===&gt;</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoDebe)}</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoHaber)}</td>
                                        <td className="px-3 py-2" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            if (row._tipo === "total-mes") {
                                return (
                                    <tr key={`total-mes-${index}`} className="bg-gray-100 font-semibold text-gray-900">
                                        <td className="px-3 py-2" colSpan={2}></td>
                                        <td className="px-3 py-2 text-left" colSpan={3}>TOTAL MVTO MES ===&gt;</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoDebe)}</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoHaber)}</td>
                                        <td className="px-3 py-2" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            if (row._tipo === "total-acumulado") {
                                return (
                                    <tr key={`total-acum-${index}`} className="bg-gray-200 font-bold text-gray-900">
                                        <td className="px-3 py-2" colSpan={2}></td>
                                        <td className="px-3 py-2 text-left" colSpan={3}>TOTAL MVTO ACUMULADO ===&gt;</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoDebe)}</td>
                                        <td className="px-3 py-2 text-right">{formatNumber(row.montoHaber)}</td>
                                        <td className="px-3 py-2" colSpan={2}></td>
                                    </tr>
                                );
                            }
                            return (
                                <tr key={`row-${index}`} className="border-t text-gray-900 page-break-avoid">
                                    <td className="px-3 py-2 whitespace-nowrap">{row.cuenta.replace(/-/g, "")}</td>
                                    <td className="px-3 py-2 text-right">{row.compro || ""}</td>
                                    <td className="px-3 py-2 text-right">{row.refer || ""}</td>
                                    <td className="px-3 py-2 text-right">{row.cencos || ""}</td>
                                    <td className="px-3 py-2 text-right">{row.dia || ""}</td>
                                    <td className="px-3 py-2 text-right">{formatNumber(row.montoDebe)}</td>
                                    <td className="px-3 py-2 text-right">{formatNumber(row.montoHaber)}</td>
                                    <td className="px-3 py-2 text-right">{formatNumber(row.montoMe)}</td>
                                    <td className="px-3 py-2 text-xs">{row.texto}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};