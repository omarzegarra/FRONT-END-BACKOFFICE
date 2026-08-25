export interface BalanceRow {
  activo: number;
  cuenta: number;
  rubro: number;
  gananciaFuncion: number;
  gananciaNaturaleza: number;
  nroCuenta: string;
  nombreCuenta: string;
  pasivo: number;
  perdidaFuncion: number;
  perdidaNaturaleza: number;
  saldoCierre: number;
  saldoApertura: number;
  saldoDebe: number;
  saldoHaber: number;
  saldoSalida: number;
}

export const mapBalanceResponseToRows = (data: any[]): BalanceRow[] => {
  return data.map(item => {
    return {
      activo: item.activo,
      cuenta: item.cuenta,
      rubro: item.rubro,
      gananciaFuncion: item.gananciaFuncion,
      gananciaNaturaleza: item.gananciaNaturaleza,
      nombreCuenta: (item.nomEmp ?? item.nombre ?? item.nombreCuenta ?? '').trim(),
      nroCuenta: item.nroCuenta,
      pasivo: item.pasivo,
      perdidaFuncion: item.perdidaFuncion,
      perdidaNaturaleza: item.perdidaNaturaleza,
      saldoCierre: item.saldoCierre,
      saldoApertura: item.saldoApertura,
      saldoDebe: item.saldoDebe,
      saldoHaber: item.saldoHaber,
      saldoSalida: item.saldoSalida,
    };
  });
};