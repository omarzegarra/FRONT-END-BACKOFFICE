'use client';

import { ILibroCajaBancosResponse } from "modules/bookkeeping/modules/accounting-entries/interface/accounting-entries.interface";
import { AccountingContext } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/types/accounting";
import { useLibroCajaPreviewST } from "../../hooks/useLibroCajaPreviewST";
import { Fragment, useMemo } from "react";
import { PreviewSkeleton } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/PreviewSkeleton";
import { TituloResumen } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/TituloResumen";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getReportLibroCajaBancosExportUrl } from "modules/bookkeeping/modules/accounting-entries/services/accounting-entries.service";
import { downloadPreviewPdf } from "modules/bookkeeping/modules/accounting-entries/ui/modal-preview-report-accounting/util/downloadIndiceCajaPdf";

interface LibroCajaPreviewSTProps {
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

export const LibroCajaPreviewST = ({ context }: LibroCajaPreviewSTProps) => {
    const { data, isLoading, isError } = useLibroCajaPreviewST(context);
    const setLoader = useLoaderStore((state) => state.setLoader);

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

    const formatNumber = (value: number | null | undefined): string => {
        if (value === null || value === undefined) return "";
        const num = Number(value);
        if (isNaN(num)) return "";
        const isNegative = num < 0;
        const formatted = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(num));
        return isNegative ? `${formatted}-` : formatted;
    };

    const formatNumberOrEmpty = (value: number | null | undefined): string => {
        if (value === null || value === undefined || value === 0) return "";
        return formatNumber(value);
    };

    const extractNumeroCuentaBanco = (nombreCuenta: string): string => {
        const match = nombreCuenta.match(/\d{10,}/);
        return match ? match[0] : "";
    };

    const getTipoMoneda = (nombreCuenta: string): string => {
        const upper = nombreCuenta.toUpperCase();
        if (upper.includes(" ME ") || upper.includes("EXTRANJERA")) return "MONEDA EXTRANJERA";
        return "MONEDA NACIONAL";
    };

    if (isLoading) return <PreviewSkeleton />;

    if (isError || !data) {
        return <div className="text-red-500 text-sm">No se pudo cargar la previsualización del Libro Caja y Bancos.</div>;
    }

    const handleExcel = async () => {
        if (!context) return;
        setLoader(true);
        try {
            await getReportLibroCajaBancosExportUrl({
                companyCode: context.companyCode,
                periodo: context.periodo
            });
        } finally {
            setLoader(false);
        }
    };

    return (
        <div className="flex flex-col gap-4" id="libro-caja-pdf">
            <div className="flex justify-end gap-3 mb-3">
                <button onClick={handleExcel} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded">
                    Descargar Excel
                </button>
                <button
                    onClick={() => downloadPreviewPdf({ elementId: 'libro-caja-pdf', filename: 'SCOR429_LIBRO_CAJA.pdf', orientation: 'landscape' })}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded"
                >
                    Descargar PDF
                </button>
            </div>
            <TituloResumen
                nomEmpresa={context?.companyName ?? ""}
                tituloReporte={`SCOR429 LIBRO CAJA Y BANCOS EN MONEDA NACIONAL AL : ${context?.periodo ?? ""}`}
            />
            <div className="border rounded">
                <table className="w-full text-sm font-mono table-fixed">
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
                                <tr className="bg-indigo-100">
                                    <td colSpan={9} className="px-2 py-2 font-bold text-gray-900">
                                        Cuenta: {cuenta.cuentaNum} &nbsp;&nbsp;&nbsp; {cuenta.nombreCuenta}
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={9} className="px-2 py-1 pl-8 text-gray-700">
                                        {getTipoMoneda(cuenta.nombreCuenta)} {extractNumeroCuentaBanco(cuenta.nombreCuenta)}
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL {cuenta.fechaSaldoAnt}</td>
                                    <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMe)}</td>
                                    <td className="px-2 py-1 text-right text-gray-900"></td>
                                    <td className="px-2 py-1 text-right text-gray-900"></td>
                                    <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMn)}</td>
                                </tr>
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
                                <tr>
                                    <td colSpan={6}></td>
                                    <td colSpan={2} className="px-2 py-1 text-center text-gray-900">-----------------------</td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td colSpan={6}></td>
                                    <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalIngresos)}</td>
                                    <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.totalEgresos)}</td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL : {cuenta.fechaSaldoAnt} ===&gt;</td>
                                    <td></td>
                                    <td className="px-2 py-1 text-right text-gray-900">{formatNumber(cuenta.saldoIniMn)}</td>
                                    <td></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td colSpan={5} className="px-2 py-1 text-right text-gray-900">SALDO AL : {cuenta.fechaSaldoFin} ===&gt;</td>
                                    <td className="px-2 py-1 text-right text-gray-900">{formatNumberOrEmpty(cuenta.saldoFinalMe)}</td>
                                    <td></td>
                                    <td className="px-2 py-1 text-right border-t border-gray-400 text-gray-900">{formatNumber(cuenta.saldoFinalMn)}</td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td colSpan={6}></td>
                                    <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoIniMn + cuenta.totalIngresos)}</td>
                                    <td className="px-2 py-1 text-right font-medium text-gray-900">{formatNumber(cuenta.saldoIniMn + cuenta.totalIngresos)}</td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td colSpan={6}></td>
                                    <td colSpan={2} className="px-2 py-1 text-center text-gray-900">===================================</td>
                                    <td></td>
                                </tr>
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
export default LibroCajaPreviewST;