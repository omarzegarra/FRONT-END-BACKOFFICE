import { CronogramaConsolidadoItem } from "../types/cronograma.types";

const currencySymbol = (moneda: string) =>
  moneda === "USD" || moneda === "Dolares" ? "$" : "S/";

const formatMoney = (value: number, symbol: string) =>
  `${symbol} ${Number(value ?? 0).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const roundMoney = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

const formatFechaCuota = (anio: number, mes: number, dia: number): string => {
  if (!anio) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(dia)}/${pad(mes)}/${anio}`;
};

const formatEstado = (estado?: string | null) => {
  if (estado === "PAGADO") return "Pagado";
  if (estado === "PARCIAL") return "Parcial";
  if (estado === "PENDIENTE") return "Pendiente de pago";
  return "-";
};

const formatEstadoGeneral = (estado?: string | null) => {
  if (estado === "PAGADO") return "Pagado";
  if (estado === "PARCIAL") return "Parcial";
  if (estado === "PENDIENTE") return "Pendiente";
  return "-";
};

export const adaptCronogramaConsolidado = (
  data: CronogramaConsolidadoItem[],
  moneda: string,
  monedaComision?: string,
) => {
  const symbol = currencySymbol(moneda);
  return data.map((item) => {
    const comisionSymbol = item.monedaComision
      ? currencySymbol(item.monedaComision)
      : monedaComision
        ? currencySymbol(monedaComision)
        : symbol;
    return {
      periodo: item.nroCuota,
      fecha: formatFechaCuota(item.anioCuota, item.mesCuota, item.diaCuota),
      capital: formatMoney(item.saldoCapital, symbol),
      amortizacion: formatMoney(item.capital, symbol),
      interes: formatMoney(item.interes, symbol),
      total: formatMoney(item.capital + item.interes, symbol),
      totalStatus: formatEstado(item.estadoTotal),
      comAdmin: formatMoney(item.totalComisionBase, comisionSymbol),
      comAdminStatus: formatEstado(item.estadoComision),
      igv: formatMoney(item.totalIgv, comisionSymbol),
      totalComAdm: formatMoney(item.totalComision, comisionSymbol),
      fechaUltimoPago: item.fechaUltimoPago || "-",
      estado: formatEstadoGeneral(item.estado),
      raw: {
        nroCuota: item.nroCuota,
        capital: item.capital,
        saldoCapital: item.saldoCapital,
        interes: item.interes,
        totalObligacion: item.totalObligacion,
        totalComision: item.totalComision,
        totalComisionBase: item.totalComisionBase,
        totalIgv: item.totalIgv,
        montoObligacionPagado: item.montoObligacionPagado,
        montoComisionPagado: item.montoComisionPagado,
        montoAmortizacionPagado: item.montoAmortizacionPagado ?? 0,
        montoInteresPagado: item.montoInteresPagado ?? 0,
        saldoObligacionPendiente: item.saldoObligacionPendiente,
        saldoComisionPendiente: item.saldoComisionPendiente,
        saldoAmortizacionPendiente: item.saldoAmortizacionPendiente ?? null,
        saldoInteresPendiente: item.saldoInteresPendiente ?? null,
        estadoPago: item.estadoPago,
        estadoTotal: item.estadoTotal,
        estadoComision: item.estadoComision,
        estado: item.estado,
        seem: item.seem,
        seri: item.seri,
        historico: item.historico ?? false,
      },
    };
  });
};

type CronogramaAdaptado = ReturnType<typeof adaptCronogramaConsolidado>[number];

export const aplicarParticipacionInversionista = (
  periodos: CronogramaAdaptado[],
  participacion: number,
  moneda: string,
) => {
  const symbol = currencySymbol(moneda);
  return periodos.map((periodo) => {
    const amortizacion = roundMoney(periodo.raw.capital * participacion);
    const interes = roundMoney(periodo.raw.interes * participacion);
    const capital = roundMoney(periodo.raw.saldoCapital * participacion);
    const total = roundMoney(amortizacion + interes);

    return {
      ...periodo,
      capital: formatMoney(capital, symbol),
      amortizacion: formatMoney(amortizacion, symbol),
      interes: formatMoney(interes, symbol),
      total: formatMoney(total, symbol),
      raw: {
        ...periodo.raw,
        capital: amortizacion,
        saldoCapital: capital,
        interes,
        totalObligacion: roundMoney(
          periodo.raw.totalObligacion * participacion,
        ),
        montoObligacionPagado: roundMoney(
          periodo.raw.montoObligacionPagado * participacion,
        ),
        montoAmortizacionPagado: roundMoney(
          (periodo.raw.montoAmortizacionPagado ?? 0) * participacion,
        ),
        montoInteresPagado: roundMoney(
          (periodo.raw.montoInteresPagado ?? 0) * participacion,
        ),
        saldoObligacionPendiente: roundMoney(
          periodo.raw.saldoObligacionPendiente * participacion,
        ),
        saldoAmortizacionPendiente:
          periodo.raw.saldoAmortizacionPendiente == null
            ? null
            : roundMoney(
                periodo.raw.saldoAmortizacionPendiente * participacion,
              ),
        saldoInteresPendiente:
          periodo.raw.saldoInteresPendiente == null
            ? null
            : roundMoney(periodo.raw.saldoInteresPendiente * participacion),
      },
    };
  });
};
