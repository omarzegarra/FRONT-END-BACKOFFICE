import { BalanceReportType } from "./BalanceTable";
import { useBalancePreview } from "./hooks/useBalancePreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { TituloResumen } from "./TituloResumen";
import { AccountingContext } from "./types/accounting";
import { BalanceRow, mapBalanceResponseToRows } from "./types/balance.mapper";
import { formatNum } from "./util/formatNum";

interface BalancePreviewProps {
  context: AccountingContext | null;
  type: BalanceReportType;
}

export const BalancePreview = ({ context, type }: BalancePreviewProps) => {
  const { data, isLoading, isError } = useBalancePreview(context, type);

  if (isLoading) return <PreviewSkeleton/>;

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización del Balance.
      </div>
    );
  } 
  let title = "";
  const isAnalitico = type === 'BAL_ANALITICO_10';
  if (isAnalitico) {
    title = "SCOR137 BALANCE DE COMPROBACION A 10 DIGITOS AL: " + context?.periodo;
  }
  const isNivelReducido = type === 'BAL_COMP_2';
  if (isNivelReducido) {
    title = "SCOR133 BALANCE DE COMPROBACION A 2 DIGITOS AL: " + context?.periodo;
  }
  const isNivelCompleto = type === 'BAL_COMP_10';
  if (isNivelCompleto) {
    title = "SCOR131B BALANCE DE COMPROBACION A 10 DIGITOS AL: " + context?.periodo;
  }
  const rows = mapBalanceResponseToRows(data as any);
  return (
    <div id="balance-pdf" className="flex flex-col gap-4">
      <TituloResumen 
        nomEmpresa={context.companyName}
        tituloReporte={title}  />

      <BalanceTable
        registros={rows}
        showAnalitico={isAnalitico}
        showNivelReducido={isNivelReducido}
        showNivelCompleto={isNivelCompleto}
      />

    </div>
  );
};

const BalanceTable = ({
  registros,
  showAnalitico,
  showNivelReducido,
  showNivelCompleto,
}: {
  registros: BalanceRow[];
  showAnalitico: boolean;
  showNivelReducido: boolean;
  showNivelCompleto: boolean;
}) => {
  
  const totals = registros.reduce(
  (acc, r) => {
    acc.saldoApertura += r.saldoApertura ?? 0;
    acc.saldoDebe += r.saldoDebe ?? 0;
    acc.saldoHaber += r.saldoHaber ?? 0;
    acc.saldoCierre += r.saldoSalida ?? r.saldoCierre ?? 0;

    acc.activo += r.activo ?? 0;
    acc.pasivo += r.pasivo ?? 0;

    acc.perdidaNaturaleza += r.perdidaNaturaleza ?? 0;
    acc.gananciaNaturaleza += r.gananciaNaturaleza ?? 0;

    acc.perdidaFuncion += r.perdidaFuncion ?? 0;
    acc.gananciaFuncion += r.gananciaFuncion ?? 0;

    return acc;
  },
  {
    saldoApertura: 0,
    saldoDebe: 0,
    saldoHaber: 0,
    saldoCierre: 0,

    activo: 0,
    pasivo: 0,

    perdidaNaturaleza: 0,
    gananciaNaturaleza: 0,
    perdidaFuncion: 0,
    gananciaFuncion: 0,
  }
);

// Calcular diferencias (igual que en Java)
  const diferenciaBalance = Math.abs(totals.activo - totals.pasivo);
  const diferenciaNaturaleza = Math.abs(totals.perdidaNaturaleza - totals.gananciaNaturaleza);
  const diferenciaFuncion = Math.abs(totals.perdidaFuncion - totals.gananciaFuncion);

  // Ajustes: van en ambas columnas del par
  const ajustes = {
    activo: diferenciaBalance,
    pasivo: diferenciaBalance,
    perdidaNaturaleza: diferenciaNaturaleza,
    gananciaNaturaleza: diferenciaNaturaleza,
    perdidaFuncion: diferenciaFuncion,
    gananciaFuncion: diferenciaFuncion,
  };

  // Calcular totales cuadrados
  const cuadrados = {
    activo: totals.activo + ajustes.activo,
    pasivo: totals.pasivo + ajustes.pasivo,
    perdidaNaturaleza: totals.perdidaNaturaleza + ajustes.perdidaNaturaleza,
    gananciaNaturaleza: totals.gananciaNaturaleza + ajustes.gananciaNaturaleza,
    perdidaFuncion: totals.perdidaFuncion + ajustes.perdidaFuncion,
    gananciaFuncion: totals.gananciaFuncion + ajustes.gananciaFuncion,
  };

  
  return (
    <div className="border rounded overflow-x-auto">
      <table className="min-w-full text-xs">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th rowSpan={2} className="px-3 py-2 text-left">NRO.CUENTA</th>
            <th rowSpan={2} className="px-3 py-2 text-left">NOMBRE DE LA CUENTA</th>
            {showAnalitico && (
              <th rowSpan={2} className="px-3 py-2 text-center">SALDOS AL CIERRE</th>
            )}
            {(showNivelReducido || showNivelCompleto) && (
              <th rowSpan={2} className="px-3 py-2 text-left">SALDO APERTURA</th>
            )}
            {(showNivelReducido || showNivelCompleto) && (
              <th rowSpan={2} className="px-3 py-2 text-left">SALDO DEBE</th>
            )}
            {(showNivelReducido || showNivelCompleto) && (
              <th rowSpan={2} className="px-3 py-2 text-left">SALDO HABER</th>
            )}
            {(showNivelReducido || showNivelCompleto) && (
              <th rowSpan={2} className="px-3 py-2 text-left">SALDO CIERRE</th>
            )}

            {showAnalitico && (
              <th colSpan={2} className="px-3 py-2 text-center">BALANCE</th>
            )}
            {showAnalitico && (
              <th colSpan={2} className="px-3 py-2 text-center">EEGG Y PP X NATURALEZA</th>
            )}
            {showAnalitico && (
              <th colSpan={2} className="px-3 py-2 text-center">EEGG Y PP X FUNCION</th>
            )}
            
          </tr>
          {showAnalitico && (
            <tr>
              <th className="px-2 py-1 text-right">ACTIVO</th>
              <th className="px-2 py-1 text-right">PASIVO</th>
              <th className="px-2 py-1 text-right">PERDIDA</th>
              <th className="px-2 py-1 text-right">GANANCIA</th>
              <th className="px-2 py-1 text-right">PERDIDA</th>
              <th className="px-2 py-1 text-right">GANANCIA</th>
            </tr>
          )}
        </thead>

        <tbody>
          {registros.map((r, idx) => (
            <tr key={r.cuenta - r.rubro} className="border-t page-break-avoid">
              {(!showNivelCompleto) && (
              <td className="px-3 py-2 font-mono text-gray-800 whitespace-nowrap">{r.cuenta.toString().replace(/-/g, "")}{r.rubro}</td>
              )}
              {(showNivelCompleto) && (
                <td className="px-3 py-2 font-mono text-gray-800 whitespace-nowrap">{r.nroCuenta}</td>
              )}
              <td className="px-3 py-2 text-gray-800">{r.nombreCuenta}</td>
              {showAnalitico && (
                <td className="px-3 py-2 text-gray-800 text-right">{r.saldoCierre? formatNum(r.saldoCierre): 0}</td>
              )}
              {(showNivelReducido || showNivelCompleto) && (
                <td className="px-3 py-2 font-mono text-gray-800 text-right">{r.saldoApertura? formatNum(r.saldoApertura): 0}</td>
              )}
              {(showNivelReducido || showNivelCompleto) && (
                <td className="px-3 py-2 font-mono text-gray-800 text-right">{r.saldoDebe? formatNum(r.saldoDebe): 0}</td>
              )}
              {(showNivelReducido || showNivelCompleto) && (
                <td className="px-3 py-2 font-mono text-gray-800 text-right">{r.saldoHaber? formatNum(r.saldoHaber): 0}</td>
              )}
              {showNivelReducido && (
                <td className="px-3 py-2 font-mono text-gray-800 text-right">{r.saldoSalida? formatNum(r.saldoSalida): 0}</td>
              )}
              { showNivelCompleto && (
                <td className="px-3 py-2 font-mono text-gray-800 text-right">{r.saldoCierre? formatNum(r.saldoCierre): 0}</td>
              )}

              {showAnalitico && (
                <td className="px-3 py-2 text-gray-800 text-right">{r.activo? formatNum(r.activo): 0}</td>
              )}

              {showAnalitico && (
                <td className="px-3 py-2 text-gray-800 text-right">{r.pasivo? formatNum(r.pasivo): 0}</td>
              )}

              {showAnalitico && (
                <td className="px-2 py-2 text-right text-gray-800">{r.perdidaNaturaleza? formatNum(r.perdidaNaturaleza): 0}</td>
              )}
              {showAnalitico && (
                <td className="px-2 py-2 text-right text-gray-800">{r.gananciaNaturaleza? formatNum(r.gananciaNaturaleza): 0}</td>
              )}
              {showAnalitico && (
                <td className="px-2 py-2 text-right text-gray-800">{r.perdidaFuncion? formatNum(r.perdidaFuncion): 0}</td>
              )}
              {showAnalitico && (
                <td className="px-2 py-2 text-right text-gray-800">{r.gananciaFuncion? formatNum(r.gananciaFuncion): 0}</td>
              )}
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-gray-100 font-semibold border-t text-gray-900">
          <tr className="page-break-avoid">
            <td className="px-3 py-2" colSpan={2}>
              TOTAL
            </td>

            {(showNivelReducido || showNivelCompleto) && (
              <td className="px-3 py-2 font-mono text-right">
                {formatNum(totals.saldoApertura)}
              </td>
            )}

            {(showNivelReducido || showNivelCompleto) && (
              <td className="px-3 py-2 font-mono text-right">
                {formatNum(totals.saldoDebe)}
              </td>
            )}

            {(showNivelReducido || showNivelCompleto) && (
              <td className="px-3 py-2 font-mono text-right">
                {formatNum(totals.saldoHaber)}
              </td>
            )}

            {showNivelReducido && (
              <td className="px-3 py-2 font-mono text-right">
                {formatNum(totals.saldoCierre)}
              </td>
            )}

            {showNivelCompleto && (
              <td className="px-3 py-2 font-mono text-right">
                {formatNum(totals.saldoCierre)}
              </td>
            )}

            {showAnalitico && (
              <>
                <td className="px-3 py-2 text-right">
                  {formatNum(totals.activo)}
                </td>
                <td className="px-3 py-2 text-right">
                  {formatNum(totals.pasivo)}
                </td>

                <td className="px-3 py-2 text-right">
                  {formatNum(totals.perdidaNaturaleza)}
                </td>
                <td className="px-3 py-2 text-right">
                  {formatNum(totals.gananciaNaturaleza)}
                </td>

                <td className="px-3 py-2 text-right">
                  {formatNum(totals.perdidaFuncion)}
                </td>
                <td className="px-3 py-2 text-right">
                  {formatNum(totals.gananciaFuncion)}
                </td>
              </>
            )}
          </tr>

{/* Fila 2: AJUSTES (solo para analítico) */}
          {showAnalitico && (
            <tr className="page-break-avoid">
              <td className="px-3 py-2" colSpan={2}></td>
              <td className="px-3 py-2 text-right">{formatNum(0)}</td>
              <td className="px-3 py-2 text-right">{formatNum(ajustes.activo)}</td>
              <td className="px-3 py-2 text-right">{formatNum(ajustes.pasivo)}</td>
              <td className="px-3 py-2 text-right">{formatNum(0)}</td>
              <td className="px-3 py-2 text-right">{formatNum(ajustes.gananciaNaturaleza)}</td>
              <td className="px-3 py-2 text-right">{formatNum(0)}</td>
              {/* <td className="px-3 py-2 text-right">{formatNum(ajustes.gananciaFuncion)}</td> */}
            </tr>
          )}

          {/* Fila 3: TOTALES CUADRADOS (solo para analítico) */}
          {showAnalitico && (
            <tr className="page-break-avoid bg-gray-200">
              <td className="px-3 py-2" colSpan={2}></td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.activo)}</td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.activo)}</td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.pasivo)}</td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.perdidaNaturaleza)}</td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.gananciaNaturaleza)}</td>
              <td className="px-3 py-2 text-right">{formatNum(cuadrados.perdidaFuncion)}</td>
              {/* <td className="px-3 py-2 text-right">{formatNum(cuadrados.gananciaFuncion)}</td> */}
            </tr>
          )}

        </tfoot>
      </table>
    </div>
  );
};