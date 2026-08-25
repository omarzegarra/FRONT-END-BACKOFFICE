import { useMemo } from "react";
import { CuentaSaldoDetalleResponse } from "../interfaces/cuenta-saldo-detalle.interface";

export interface CuentaRow {
  codigoCuenta: number
  banco: string;
  tipoCuenta: string;
  moneda: string;
  numeroCuenta: string;
  numeroInterbancaria: string;
  saldoDisponible: number;
  saldoContable: number;
  saldoProvisionado: number;
}

export const useCuentasTable = (saldoDetalleCuenta: CuentaSaldoDetalleResponse | null) => {
 
  const data: CuentaRow[] = useMemo(() => {
     if (!saldoDetalleCuenta) return [];

      return [
      {
        codigoCuenta: saldoDetalleCuenta.codigoCuenta,
        banco: saldoDetalleCuenta.nombreBanco,
        tipoCuenta: "Cuenta corriente",
        moneda: saldoDetalleCuenta.moneda,
        numeroCuenta: saldoDetalleCuenta.cuentaOrigen,
        numeroInterbancaria: "",
        saldoDisponible: saldoDetalleCuenta.saldoDisponible,
        saldoContable: saldoDetalleCuenta.saldoContable,
        saldoProvisionado: saldoDetalleCuenta.saldoProvisionado
      }
    ];


  }, [saldoDetalleCuenta]);

  return {
    data
  };
};