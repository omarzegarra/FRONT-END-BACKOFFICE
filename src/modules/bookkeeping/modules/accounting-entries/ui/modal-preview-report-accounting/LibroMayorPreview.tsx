import { Fragment, useMemo } from "react";
import { useLibroMayorPreview } from "./hooks/useLibroMayorPreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { TituloResumen } from "./TituloResumen";
import { ILibroMayorResponse } from "../../interface/accounting-entries.interface";

interface AccountingContext {
  companyCode: number;
  companyName: string;
  periodo: string;
}

interface LibroMayorPreviewProps {
  context: AccountingContext | null;
}

interface CuentaAgrupada {
  numeroCuenta: string;
  nombreCuenta: string;
  fechaSaldoAnt: string;
  saldoAntMn: number;
  saldoAntMe: number;
  totalDebe: number;
  totalHaber: number;
  totalUsd: number;
  saldoFinalMn: number;
  saldoFinalMe: number;
  tieneMov: number;
  cuentaNum: number;
  movimientos: ILibroMayorResponse[];
}

interface TotalesGenerales {
  totalMvtoAcumAntDebe: number;
  totalMvtoAcumAntHaber: number;
  totalMvtoMesDebe: number;
  totalMvtoMesHaber: number;
  totalMvtoAcumuladoDebe: number;
  totalMvtoAcumuladoHaber: number;
  diferencia: number;
}

{/* <TituloResumen 
        nomEmpresa={context.companyName} 
        tituloReporte={"SCOR409 LIBRO MAYOR DE CUENTAS EN MONEDA NACIONAL A : " + context.periodo}/> */}


export const LibroMayorPreview = ({ context }: LibroMayorPreviewProps) => {
  const { data, isLoading, isError } = useLibroMayorPreview(context);

  // Agrupar datos por cuenta
  const cuentasAgrupadas = useMemo((): CuentaAgrupada[] => {
    if (!data || data.length === 0) return [];

    const grupos = new Map<number, CuentaAgrupada>();

    data.forEach((row: ILibroMayorResponse) => {
      if (!grupos.has(row.cuentaNum)) {
        grupos.set(row.cuentaNum, {
          numeroCuenta: row.numeroCuenta,
          nombreCuenta: row.nombreCuenta.trim(),
          fechaSaldoAnt: row.fechaSaldoAnt,
          saldoAntMn: row.saldoAntMn,
          saldoAntMe: row.saldoAntMe,
          totalDebe: row.totalDebe,
          totalHaber: row.totalHaber,
          totalUsd: row.totalUsd,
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

   const totalesGenerales = useMemo((): TotalesGenerales => {
    if (!cuentasAgrupadas || cuentasAgrupadas.length === 0) {
      return {
        totalMvtoAcumAntDebe: 0,
        totalMvtoAcumAntHaber: 0,
        totalMvtoMesDebe: 0,
        totalMvtoMesHaber: 0,
        totalMvtoAcumuladoDebe: 0,
        totalMvtoAcumuladoHaber: 0,
        diferencia: 0,
      };
    }

    // Sumar saldos anteriores (TOTAL MVTO ACUM. ANT)
    const totalAcumAntDebe = cuentasAgrupadas.reduce((acc, cuenta) => {
      return acc + (cuenta.saldoAntMn > 0 ? cuenta.saldoAntMn : 0);
    }, 0);

    const totalAcumAntHaber = cuentasAgrupadas.reduce((acc, cuenta) => {
      return acc + (cuenta.saldoAntMn < 0 ? Math.abs(cuenta.saldoAntMn) : 0);
    }, 0);

    // Sumar movimientos del mes (TOTAL MVTO MES)
    const totalMesDebe = cuentasAgrupadas.reduce((acc, cuenta) => acc + cuenta.totalDebe, 0);
    const totalMesHaber = cuentasAgrupadas.reduce((acc, cuenta) => acc + cuenta.totalHaber, 0);

    // Total acumulado
    const totalAcumuladoDebe = totalAcumAntDebe + totalMesDebe;
    const totalAcumuladoHaber = totalAcumAntHaber + totalMesHaber;

    // Diferencia (debe ser 0 si cuadra)
    const diferencia = totalAcumuladoDebe - totalAcumuladoHaber;

    return {
      totalMvtoAcumAntDebe: totalAcumAntDebe,
      totalMvtoAcumAntHaber: totalAcumAntHaber,
      totalMvtoMesDebe: totalMesDebe,
      totalMvtoMesHaber: totalMesHaber,
      totalMvtoAcumuladoDebe: totalAcumuladoDebe,
      totalMvtoAcumuladoHaber: totalAcumuladoHaber,
      diferencia: diferencia,
    };
  }, [cuentasAgrupadas]);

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

  if (isLoading) {
    return <PreviewSkeleton />;
  }

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización del Libro Mayor.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" id="libro-mayor-pdf">
      <TituloResumen
        nomEmpresa={context?.companyName ?? ""}
        tituloReporte={`SCOR409 LIBRO MAYOR DE CUENTAS EN MONEDA NACIONAL A : ${context?.periodo ?? ""}`}
      />

      <div className="border rounded">
        <table className="w-full text-sm font-mono table-fixed">
          {/* Cabecera */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-2 py-2 text-left w-[90px]">FECHA</th>
              <th className="px-2 py-2 text-left w-[100px]">DP-NUMERO<br/>ASIENTO</th>
              <th className="px-2 py-2 text-left w-[100px]">NRO.CUENTA</th>
              <th className="px-2 py-2 text-left">C O N C E P T O</th>
              <th className="px-2 py-2 text-right w-[50px]">CLTE.</th>
              <th className="px-2 py-2 text-right w-[110px]">D E B E</th>
              <th className="px-2 py-2 text-right w-[110px]">H A B E R</th>
              <th className="px-2 py-2 text-right w-[110px]">M O N T O<br/>EN US$</th>
            </tr>
          </thead>

          <tbody>
            {cuentasAgrupadas.map((cuenta, cuentaIdx) => (
              <Fragment key={cuentaIdx}>
                {/* Fila: Cuenta + Nombre + SALDO AL */}
                <tr className="bg-indigo-100 page-break-avoid">
                  {/* <td colSpan={0}></td> */}
                  <td colSpan={2} className="px-2 py-2 font-bold text-gray-900">{cuenta.cuentaNum}</td>
                  <td className="px-2 py-2 text-gray-900">{cuenta.nombreCuenta}</td>
                  <td colSpan={2} className="px-2 py-1 text-right text-xs text-gray-900">SALDO AL {cuenta.fechaSaldoAnt}</td>
                  <td className="px-2 py-2 text-right text-gray-900">{formatNumber(cuenta.saldoAntMn)}</td>
                  <td></td>
                  <td className="px-2 py-2 text-right text-gray-900">{formatNumber(cuenta.saldoAntMe)}</td>
                </tr>

                {/* Movimientos o SIN MOVIMIENTO */}
                {cuenta.tieneMov === 0 ? (
                  <tr className="page-break-avoid">
                    <td colSpan={6}></td>
                    <td colSpan={2} className="px-2 py-1 text-right text-gray-900">*** SIN MOVIMIENTO ***</td>
                  </tr>
                ) : (
                  cuenta.movimientos.map((mov, movIdx) => (
                    <tr key={movIdx} className="border-t border-gray-100 page-break-avoid">
                      <td className="px-2 py-1 text-gray-900">{mov.fecha}</td>
                      <td className="px-2 py-1 text-gray-900">{mov.dpNumero}<br/><span className="text-gray-500">{mov.nroAsiento > 0 ? mov.nroAsiento : ""}</span></td>
                      <td className="px-2 py-1"></td>
                      <td className="px-2 py-1 truncate text-gray-900">{mov.descripcion}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{mov.cliente > 0 ? mov.cliente : ""}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.debe)}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.haber)}</td>
                      <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(mov.montoUsd)}</td>
                    </tr>
                  ))
                )}

                {/* ** TOTAL MOVIMIENTOS ** */}
                <tr className="border-t page-break-avoid">
                  <td colSpan={4} className="px-2 py-1 text-right font-bold text-gray-900">** TOTAL MOVIMIENTOS **</td>
                  <td></td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalDebe)}</td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalHaber)}</td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalUsd)}</td>
                </tr>

                {/* SALDO FINAL =====> */}
                <tr className="page-break-avoid">
                  <td colSpan={4} className="px-2 py-1 text-right text-gray-900">SALDO FINAL =====&gt;</td>
                  <td></td>
                  <td></td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoFinalMn)}</td>
                  <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoFinalMe)}</td>
                </tr>

                {/* Espacio entre cuentas */}
                <tr className="page-break-avoid">
                  <td colSpan={8} className="py-3"></td>
                </tr>
              </Fragment>
            ))}

            <tr className="border-t-2 border-gray-400 bg-gray-50 page-break-avoid">
              <td colSpan={4} className="px-2 py-2 text-right font-bold text-gray-900">TOTAL MVTO ACUM. ANT ====&gt;</td>
              <td></td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoAcumAntDebe)}</td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoAcumAntHaber)}</td>
              <td></td>
            </tr>

            {/* TOTAL MVTO MES ===> */}
            <tr className="bg-gray-50 page-break-avoid">
              <td colSpan={4} className="px-2 py-2 text-right font-bold text-gray-900">TOTAL MVTO MES ====&gt;</td>
              <td></td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoMesDebe)}</td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoMesHaber)}</td>
              <td></td>
            </tr>

            {/* Diferencia (si no cuadra) */}
            {/* <tr className="bg-gray-50">
              <td colSpan={6}></td>
              <td className="px-2 py-2 text-right font-medium text-gray-900">{formatNumber(totalesGenerales.diferencia)}</td>
              <td></td>
            </tr> */}

            <tr className="bg-gray-100 border-t-2 border-gray-400 page-break-avoid">
              <td colSpan={4} className="px-2 py-2 text-right font-bold text-gray-900">TOTAL MVTO ACUMULADO ====&gt;</td>
              <td></td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoAcumuladoDebe)}</td>
              <td className="px-2 py-2 text-right font-bold text-gray-900">{formatNumber(totalesGenerales.totalMvtoAcumuladoHaber)}</td>
              <td></td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LibroMayorPreview;