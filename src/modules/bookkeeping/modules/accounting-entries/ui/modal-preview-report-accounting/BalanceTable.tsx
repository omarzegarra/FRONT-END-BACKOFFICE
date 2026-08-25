import { BalanceRow } from "./types/balance.mapper";

export type BalanceReportType =
  | 'BAL_COMP_2'
  | 'BAL_COMP_10'
  | 'BAL_ANALITICO_10';

export interface BalancePreviewResponse {
    periodo: string;
    totalCuentas: number;
    totalDebe: number;
    totalHaber: number;
    diferencia: number;
}



export const BalanceTable = ({
  registros,
  showAnalitico,
  showNivelReducido,
}: {
  registros: BalanceRow[];
  showAnalitico: boolean;
  showNivelReducido: boolean;
}) => {

  const totals = registros.reduce(
    (acc, r) => {
      acc.saldoInicialDebe += r.saldoApertura ?? 0;
      acc.saldoInicialHaber += r.saldoDebe ?? 0;

      acc.movimientoDebe += r.saldoDebe ?? 0;
      acc.movimientoHaber += r.saldoDebe ?? 0;

      acc.saldoFinalDebe += r.saldoDebe ?? 0;
      acc.saldoFinalHaber += r.saldoDebe ?? 0;

      return acc;
    },
    {
      saldoInicialDebe: 0,
      saldoInicialHaber: 0,
      movimientoDebe: 0,
      movimientoHaber: 0,
      saldoFinalDebe: 0,
      saldoFinalHaber: 0,
    }
  );
  
  
  return (
  <table className="min-w-full text-xs">
    <thead>
      <tr>
        <th>Cuenta</th>
        <th>Nombre</th>

        {!showNivelReducido && <th>SubCuenta</th>}

        <th colSpan={2}>Saldo Inicial</th>
        <th colSpan={2}>Movimientos</th>
        <th colSpan={2}>Saldo Final</th>

        {showAnalitico && <th>Centro Costo</th>}
      </tr>
    </thead>

    <tbody>
      {registros.map((r, i) => (
        <tr key={`${r.rubro}-${r.cuenta}`}>
          <td>{r.cuenta}</td>
          <td>{r.nombreCuenta}</td>

          {!showNivelReducido && <td>{r.cuenta}</td>}

          <td className="text-right">{r.saldoApertura}</td>
          <td className="text-right">{r.saldoHaber}</td>

          <td className="text-right">{r.saldoDebe}</td>
          <td className="text-right">{r.saldoHaber}</td>

          <td>{r.saldoCierre}</td>
          <td>{r.saldoCierre}</td>

          {showAnalitico && <td>{r.rubro}</td>}
        </tr>
      ))}
    </tbody>
    <tfoot>
        <tr className="font-semibold border-t">
          <td colSpan={showNivelReducido ? 2 : 3}>TOTAL</td>

          <td>{totals.saldoInicialDebe}</td>
          <td>{totals.saldoInicialHaber}</td>

          <td>{totals.movimientoDebe}</td>
          <td>{totals.movimientoHaber}</td>

          <td>{totals.saldoFinalDebe}</td>
          <td>{totals.saldoFinalHaber}</td>

          {showAnalitico && <td />}
        </tr>
      </tfoot>
  </table>
)};