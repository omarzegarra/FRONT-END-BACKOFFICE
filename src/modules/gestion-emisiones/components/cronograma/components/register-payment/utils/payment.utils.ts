import { TipoPago } from "../types/register-payment.types";
import { CronogramaPeriodRow } from "../types/register-payment.types";
import { RegistrarPagoCuotaRequest } from "modules/gestion-emisiones/types/cronograma.types";

// ─── Moneda ────────────────────────────────────────────────────────────────────

export const currencySymbol = (m?: string): string =>
  !m || m === "USD" || m === "Dolares" ? "$" : "S/";

export const obtenerMonedaEmision = (nemonico: string): "SOL" | "USD" =>
  /^PEUSD/i.test(nemonico.trim()) ? "USD" : "SOL";

export const obtenerMonedaComision = (moneda?: string): "SOL" | "USD" => {
  const valor = moneda?.trim().toUpperCase();
  return valor === "USD" ||
    valor === "2" ||
    valor === "DOLARES" ||
    valor === "DÓLARES"
    ? "USD"
    : "SOL";
};

export const obtenerCodigoPatrimonio = (nemonico: string): string => {
  const coincidencia = nemonico
    .trim()
    .toUpperCase()
    .match(/^PE(?:SOL|USD)P?(\d{3,4})/);
  if (!coincidencia) {
    throw new Error(
      "No se pudo identificar el código de patrimonio del nemónico.",
    );
  }
  return coincidencia[1];
};

// ─── Matemáticas de pago ────────────────────────────────────────────────────────

export const splitProportional = (
  monto: number,
  weights: number[],
): number[] => {
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return weights.map(() => 0);
  const parts = weights.map(
    (w) => Math.round(((monto * w) / total) * 100) / 100,
  );
  const diff =
    Math.round((monto - parts.reduce((a, b) => a + b, 0)) * 100) / 100;
  parts[parts.length - 1] =
    Math.round((parts[parts.length - 1] + diff) * 100) / 100;
  return parts;
};

export const allocateCouponInterestFirst = (
  monto: number,
  saldoAmortizacion: number,
  saldoInteres: number,
): [number, number] => {
  const roundMoney = (value: number) =>
    Math.round((Math.max(0, value) + Number.EPSILON) * 100) / 100;

  const montoDisponible = roundMoney(monto);
  const interesPendiente = roundMoney(saldoInteres);
  const amortizacionPendiente = roundMoney(saldoAmortizacion);
  const montoInteres = Math.min(montoDisponible, interesPendiente);
  const remanente = roundMoney(montoDisponible - montoInteres);
  const montoAmortizacion = Math.min(remanente, amortizacionPendiente);

  return [roundMoney(montoAmortizacion), roundMoney(montoInteres)];
};

// ─── Constructor de payload ─────────────────────────────────────────────────────

interface BuildPayloadParams {
  paymentType: string;
  raw: CronogramaPeriodRow["raw"];
  monto: string;
  montoObligacion: string;
  montoComisionInput: string;
  montoAmortizacionInput?: string;
  montoInteresInput?: string;
  currenciesDiffer: boolean | "" | undefined;
  nemonico: string;
  monedaComision: string | undefined;
  cuenta: string;
  cuentaComision: string;
  usuario: string;
}

export const buildPayloadsFromForm = ({
  paymentType,
  raw,
  monto,
  montoObligacion,
  montoComisionInput,
  montoAmortizacionInput,
  montoInteresInput,
  currenciesDiffer,
  nemonico,
  monedaComision,
  cuenta,
  cuentaComision,
  usuario,
}: BuildPayloadParams): RegistrarPagoCuotaRequest[] => {
  const MIN_PAYMENT = 0.005;
  let tipoPago: TipoPago = "OBLG";
  let montoAmortizacion = 0;
  let montoInteres = 0;
  let montoComision = 0;
  let montoIgv = 0;

  const montoNum = parseFloat(monto) || 0;
  const montoObligNum = parseFloat(montoObligacion) || 0;
  const montoComNum = parseFloat(montoComisionInput) || 0;

  if (paymentType === "comAdmin") {
    tipoPago = "COM";
    const [com, igv] = splitProportional(montoNum, [
      raw!.totalComisionBase,
      raw!.totalIgv,
    ]);
    montoComision = com;
    montoIgv = igv;
  } else if (paymentType === "totalAmort") {
    tipoPago = "TOT";
    if (
      montoAmortizacionInput !== undefined &&
      montoInteresInput !== undefined
    ) {
      montoAmortizacion =
        Math.round((parseFloat(montoAmortizacionInput) || 0) * 100) / 100;
      montoInteres =
        Math.round((parseFloat(montoInteresInput) || 0) * 100) / 100;
    } else {
      const [c, i] = allocateCouponInterestFirst(
        montoNum,
        raw!.saldoAmortizacionPendiente ?? raw!.capital,
        raw!.saldoInteresPendiente ?? raw!.interes,
      );
      montoAmortizacion = c;
      montoInteres = i;
    }
  } else {
    tipoPago = "OBLG";
    if (currenciesDiffer) {
      const [c, i] = allocateCouponInterestFirst(
        montoObligNum,
        raw!.saldoAmortizacionPendiente ?? raw!.capital,
        raw!.saldoInteresPendiente ?? raw!.interes,
      );
      montoAmortizacion = c;
      montoInteres = i;

      const [com, igv] = splitProportional(montoComNum, [
        raw!.totalComisionBase,
        raw!.totalIgv,
      ]);
      montoComision = com;
      montoIgv = igv;
    } else {
      const totalPendiente =
        raw!.saldoObligacionPendiente + raw!.saldoComisionPendiente;
      let montoOblig = 0;
      let montoCom = 0;

      if (totalPendiente > 0) {
        montoOblig =
          Math.round(
            montoNum * (raw!.saldoObligacionPendiente / totalPendiente) * 100,
          ) / 100;
        montoCom = Math.round((montoNum - montoOblig) * 100) / 100;
      }

      const [c, i] = allocateCouponInterestFirst(
        montoOblig,
        raw!.saldoAmortizacionPendiente ?? raw!.capital,
        raw!.saldoInteresPendiente ?? raw!.interes,
      );
      montoAmortizacion = c;
      montoInteres = i;

      const [com, igv] = splitProportional(montoCom, [
        raw!.totalComisionBase,
        raw!.totalIgv,
      ]);
      montoComision = com;
      montoIgv = igv;
    }
  }

  const esObligacionMixta =
    Boolean(currenciesDiffer) && paymentType === "obligacion";

  const payloadBase: RegistrarPagoCuotaRequest = {
    nemonico,
    nroCuota: raw!.nroCuota,
    tipoPago,
    montoAmortizacion,
    montoInteres,
    montoComision,
    montoIgv,
    montoPagado:
      tipoPago === "COM"
        ? Math.round((montoComision + montoIgv) * 100) / 100
        : Math.round((montoAmortizacion + montoInteres) * 100) / 100,
    monedaEmision: obtenerMonedaEmision(nemonico),
    monedaComision: obtenerMonedaComision(monedaComision),
    codigoPatrimonio: obtenerCodigoPatrimonio(nemonico),
    cuentaCargo: cuenta,
    usuario,
    seem: raw!.seem,
    seri: raw!.seri,
  };

  const montoCupon = Math.round((montoAmortizacion + montoInteres) * 100) / 100;
  const montoComisionTotal = Math.round((montoComision + montoIgv) * 100) / 100;
  if (paymentType === "obligacion") {
    if (montoCupon <= MIN_PAYMENT && montoComisionTotal <= MIN_PAYMENT) {
      return [];
    }

    if (montoCupon <= MIN_PAYMENT) {
      return [
        {
          ...payloadBase,
          tipoPago: "COM",
          montoAmortizacion: 0,
          montoInteres: 0,
          montoPagado: montoComisionTotal,
          cuentaCargo: cuentaComision || cuenta,
        },
      ];
    }

    if (montoComisionTotal <= MIN_PAYMENT) {
      return [
        {
          ...payloadBase,
          tipoPago: "TOT",
          montoComision: 0,
          montoIgv: 0,
          montoPagado: montoCupon,
        },
      ];
    }
  }

  if (esObligacionMixta) {
    const payloads: RegistrarPagoCuotaRequest[] = [
      {
        ...payloadBase,
        tipoPago: "TOT",
        montoAmortizacion,
        montoInteres,
        montoComision: 0,
        montoIgv: 0,
        montoPagado: Math.round((montoAmortizacion + montoInteres) * 100) / 100,
        cuentaCargo: cuenta,
      },
      {
        ...payloadBase,
        tipoPago: "COM",
        montoAmortizacion: 0,
        montoInteres: 0,
        montoComision,
        montoIgv,
        montoPagado: Math.round((montoComision + montoIgv) * 100) / 100,
        cuentaCargo: cuentaComision || cuenta,
      },
    ];
    return payloads.filter((item) => item.montoPagado > MIN_PAYMENT);
  }

  return [payloadBase];
};
