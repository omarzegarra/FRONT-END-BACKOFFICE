export interface SaldoCuentaRow {
  cuenta: string;
  nombre: string;
  saldoApertura: number;
  saldoCierre: number;
  saldoDebe: number;
  saldoHaber: number;
}

export const mapSaldoResponseToRows = (data: any[]): SaldoCuentaRow[] => {
  return data.map(item => {

    return {
      cuenta: item.cuenta,
      nombre: item.nombre,
      saldoApertura: item.saldoApertura,
      saldoCierre: item.saldoCierre,
      saldoDebe: item.saldoDebe,
      saldoHaber: item.saldoHaber
    };
  });
};