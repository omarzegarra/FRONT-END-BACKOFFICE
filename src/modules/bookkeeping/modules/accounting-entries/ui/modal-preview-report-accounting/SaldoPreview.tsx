import { SaldoReportType, useSaldoPreview } from "./hooks/useSaldoPreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { TituloResumen } from "./TituloResumen";
import { AccountingContext } from "./types/accounting";
import { mapSaldoResponseToRows, SaldoCuentaRow } from "./types/saldo.mapper";
import { formatNum } from "./util/formatNum";

interface SaldoPreviewProps {
  context: AccountingContext | null;
  type: SaldoReportType;
}

export const SaldoPreview = ({ context, type }: SaldoPreviewProps) => {
  const { data, isLoading, isError } = useSaldoPreview(context, type);

  if (isLoading) return <PreviewSkeleton />;

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización de Saldos.
      </div>
    );
  }
  
let title = "";
const is2Digitos = type === 'SALDO_2';
if (is2Digitos) {
  title = "SCOR140 SALDOS DE CUENTAS EN DOLARES A 2 DIGITOS AL: " + context?.periodo;
}
const is10Digitos = type === 'SALDO_10';
if (is10Digitos) {
  title = "SCOR141 SALDOS DE CUENTAS EN DOLARES A 10 DIGITOS AL: " + context?.periodo;
}
const rows = mapSaldoResponseToRows(data as any);

  return (
    <div className="flex flex-col gap-4" id="saldo-pdf"> 
      <TituloResumen 
        nomEmpresa={context.companyName}
        tituloReporte={title}  />

      <SaldoCuentasTable cuentas={rows} />
    </div>
  );
};

const SaldoCuentasTable = ({ cuentas }: { cuentas: SaldoCuentaRow[] }) => 
 { const totals = cuentas.reduce(
    (acc, c) => {
      acc.saldoApertura += Number(c.saldoApertura) || 0;
      acc.saldoDebe += Number(c.saldoDebe) || 0;
      acc.saldoHaber += Number(c.saldoHaber) || 0;
      acc.saldoCierre += Number(c.saldoCierre) || 0;
      return acc;
    },
    {
      saldoApertura: 0,
      saldoDebe: 0,
      saldoHaber: 0,
      saldoCierre: 0,
    }
  );

  return (
  <div className="border rounded overflow-x-auto">
    <table className="min-w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
        {/* Fila 1 */}
        <tr>
          <th rowSpan={2} className="px-3 py-2 text-left">
            NRO.CUENTA
          </th>
          <th rowSpan={2} className="px-3 py-2 text-left">
            NOMBRE DE LA CUENTA
          </th>
          <th rowSpan={2} className="px-3 py-2 text-right">
            SALDO APERTURA
          </th>
          <th colSpan={2} className="px-3 py-2 text-center">
            MOVIMIENTOS DEL MES
          </th>
          <th rowSpan={2} className="px-3 py-2 text-right">
            SALDO AL CIERRE
          </th>
        </tr>

        {/* Fila 2 */}
        <tr>
          <th className="px-2 py-1 text-right">DEBE</th>
          <th className="px-2 py-1 text-right">HABER</th>
        </tr>
      </thead>
      <tbody>
        {cuentas.map((c, i) => (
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
)};