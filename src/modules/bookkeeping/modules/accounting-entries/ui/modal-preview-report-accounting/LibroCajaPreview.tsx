import { Fragment, useMemo } from "react";
import { useLibroCajaPreview } from "./hooks/useLibroCajaPreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { ILibroCajaBancosResponse } from "../../interface/accounting-entries.interface";
import { TituloResumen } from "./TituloResumen";

interface AccountingContext {
  companyCode: number;
  companyName: string;
  periodo: string;
}

interface LibroCajaPreviewProps {
  context: AccountingContext | null;
}

interface CuentaAgrupada {
  numeroCuenta: string;
  nombreCuenta: string;
  fechaSaldoAnt: string;
  saldoIniMn: number;
  saldoIniMe: number;
  totalIngresos: number;
  totalEgresos: number;
  fechaSaldoFin: string;
  saldoFinalMn: number;
  saldoFinalMe: number;
  tieneMov: number;
  cuentaNum: number;
  movimientos: ILibroCajaBancosResponse[];
}

export const LibroCajaPreview = ({ context }: LibroCajaPreviewProps) => {
  const { data, isLoading, isError } = useLibroCajaPreview(context);

  // Agrupar datos por cuenta
  const cuentasAgrupadas = useMemo((): CuentaAgrupada[] => {
    if (!data || data.length === 0) return [];

    const grupos = new Map<number, CuentaAgrupada>();

    data.forEach((row: ILibroCajaBancosResponse) => {
      if (!grupos.has(row.cuentaNum)) {
        grupos.set(row.cuentaNum, {
          numeroCuenta: row.numeroCuenta,
          nombreCuenta: row.nombreCuenta.trim(),
          fechaSaldoAnt: row.fechaSaldoAnt,
          saldoIniMn: row.saldoIniMn,
          saldoIniMe: row.saldoIniMe,
          totalIngresos: row.totalIngresos,
          totalEgresos: row.totalEgresos,
          fechaSaldoFin: row.fechaSaldoFin,
          saldoFinalMn: row.saldoFinalMn,
          saldoFinalMe: row.saldoFinalMe,
          tieneMov: row.tieneMov,
          cuentaNum: row.cuentaNum,
          movimientos: [],
        });
      }
      grupos.get(row.cuentaNum)!.movimientos.push(row);
    });

    return Array.from(grupos.values());
  }, [data]);

  // Formatear número con 2 decimales
  const formatNumber = (value: number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    const num = Number(value);
    if (isNaN(num)) return "";

    const isNegative = num < 0;
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.abs(num));

    return isNegative ? `${formatted}-` : formatted;
  };

  // Formatear número, retorna vacío si es 0
  const formatNumberOrEmpty = (value: number | null | undefined): string => {
    if (value === null || value === undefined || value === 0) return "";
    return formatNumber(value);
  };

  // Extraer número de cuenta bancaria del nombre
  const extractNumeroCuentaBanco = (nombreCuenta: string): string => {
    const match = nombreCuenta.match(/\d{10,}/);
    return match ? match[0] : "";
  };

  // Determinar tipo de moneda basado en el nombre de la cuenta
  const getTipoMoneda = (nombreCuenta: string): string => {
    const upper = nombreCuenta.toUpperCase();
    if (upper.includes(" ME ") || upper.includes("EXTRANJERA")) {
      return "MONEDA EXTRANJERA";
    }
    return "MONEDA NACIONAL";
  };

  if (isLoading) {
    return <PreviewSkeleton />;
  }

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización del Libro Caja y Bancos.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" id="libro-caja-pdf">
      <TituloResumen
        nomEmpresa={context?.companyName ?? ""}
        tituloReporte={`SCOR429 LIBRO CAJA Y BANCOS EN MONEDA NACIONAL AL : ${context?.periodo ?? ""}`}
      />

      <div className="border rounded">
        <table className="w-full text-sm font-mono table-fixed">
          {/* Cabecera */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-2 py-2 text-left w-[40px]">DIA</th>
              <th className="px-2 py-2 text-left w-[70px]">TIPO<br/>COMPR.</th>
              <th className="px-2 py-2 text-left w-[100px]">DOCUMENTO</th>
              <th className="px-2 py-2 text-right w-[50px]">CLTE.</th>
              <th className="px-2 py-2 text-left">DESCRIPCION</th>
              <th className="px-2 py-2 text-right w-[100px]">MONTO EN<br/>USD$</th>
              <th className="px-2 py-2 text-right w-[100px]">INGRESO</th>
              <th className="px-2 py-2 text-right w-[100px]">EGRESO</th>
              <th className="px-2 py-2 text-right w-[110px]">SALDO</th>
            </tr>
          </thead>

          <tbody>
            {cuentasAgrupadas.map((cuenta, cuentaIdx) => (
              <Fragment key={cuentaIdx}>
                {/* Fila 1: Cuenta + Nombre */}
                <tr className="bg-indigo-100">
                  <td colSpan={9} className="px-2 py-2 font-bold text-gray-900">
                    Cuenta: {cuenta.cuentaNum} &nbsp;&nbsp;&nbsp; {cuenta.nombreCuenta}
                  </td>
                </tr>

                {/* Fila 2: Tipo moneda + Número cuenta bancaria */}
                <tr>
                  <td colSpan={9} className="px-2 py-1 pl-8 text-gray-700">
                    {getTipoMoneda(cuenta.nombreCuenta)} {extractNumeroCuentaBanco(cuenta.nombreCuenta)}
                  </td>
                </tr>

                {/* Fila 3: Saldo inicial */}
                <tr>
                  <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL {cuenta.fechaSaldoAnt}</td>
                  <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMe)}</td>
                  <td className="px-2 py-1 text-right text-gray-900"></td>
                  <td className="px-2 py-1 text-right text-gray-900"></td>
                  <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMn)}</td>
                </tr>

                {/* Movimientos o SIN MOVIMIENTO */}
                {cuenta.tieneMov === 0 ? (
                  <tr>
                    <td colSpan={7}></td>
                    <td colSpan={2} className="px-2 py-1 text-right text-gray-900 text-xs">*** SIN MOVIMIENTO ***</td>
                  </tr>
                ) : (
                  cuenta.movimientos.map((mov, movIdx) => (
                    <tr key={movIdx} className="border-t border-gray-100">
                      <td className="px-2 py-1 text-gray-900">{mov.dia > 0 ? mov.dia : ""}</td>
                      <td className="px-2 py-1 text-gray-900">{mov.compro > 0 ? `${mov.tipoCompra || ""}`.trim() : ""}</td>
                      <td className="px-2 py-1 text-gray-900">{mov.documento > 0 ? mov.documento : ""}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{mov.cliente > 0 ? mov.cliente : ""}</td>
                      <td className="px-2 py-1 truncate text-gray-900">{mov.descripcion}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.montoUsd)}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.ingreso)}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.egreso)}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumber(mov.saldo)}</td>
                    </tr>
                  ))
                )}

                {/* Línea separadora */}
                <tr>
                  <td colSpan={6}></td>
                  <td colSpan={2} className="px-2 py-1 text-center text-gray-900">-----------------------</td>
                  <td></td>
                </tr>

                {/* Totales ingresos/egresos del mes */}
                <tr>
                  <td colSpan={6}></td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalIngresos)}</td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalEgresos)}</td>
                  <td></td>
                </tr>

                {/* Saldo anterior - EN COLUMNA INGRESO */}
                <tr>
                  <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL : {cuenta.fechaSaldoAnt} ===&gt;</td>
                  <td></td>
                  <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMn)}</td>
                  <td></td>
                  <td></td>
                </tr>

                {/* Saldo final - EN COLUMNA EGRESO con línea arriba */}
                <tr>
                  <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL : {cuenta.fechaSaldoFin} ===&gt;</td>
                  <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(cuenta.saldoFinalMe)}</td>
                  <td></td>
                  <td className="px-2 py-1 text-right border-t border-gray-400 text-gray-900">{formatNumber(cuenta.saldoFinalMn)}</td>
                  <td></td>
                </tr>

                {/* Totales finales de la cuenta */}
                <tr>
                  <td colSpan={6}></td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoIniMn + cuenta.totalIngresos)}</td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoIniMn + cuenta.totalIngresos)}</td>
                  <td></td>
                </tr>

                {/* Línea doble final */}
                <tr>
                  <td colSpan={6}></td>
                  <td colSpan={2} className="px-2 py-1 text-center text-gray-900">===================================</td>
                  <td></td>
                </tr>

                {/* Espacio entre cuentas */}
                <tr>
                  <td colSpan={9} className="py-3"></td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LibroCajaPreview;