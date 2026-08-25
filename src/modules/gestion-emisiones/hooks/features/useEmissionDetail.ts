import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useEmisionDetalleQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionDetalleQuery";
import { useCronogramaConsolidadoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaConsolidadoQuery";
import { useCronogramaHistoricoQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaHistoricoQuery";
import { useCronogramaVersionesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaVersionesQuery";
import { useInversionistasPosicionQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPosicionQuery";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";

export interface EmissionDetail {
  montoEmision: string;
  plazo: string;
  valorNominal: string;
  periodos: string;
  monedaEmision: string;
  cantidadBonos: string;
  tasaTea: string;
  fechaInicio: string;
  fechaGeneracion: string;
  fechaFin: string;
  periodicidad: string;
}

const formatDateDDMMYYYY = (dateStr?: string | null): string => {
  if (!dateStr) return "-";
  const s = String(dateStr).trim();
  if (s.length === 8 && /^\d+$/.test(s)) {
    return `${s.substring(6, 8)}/${s.substring(4, 6)}/${s.substring(0, 4)}`;
  }
  if (s.includes("-") || s.includes("/")) {
    const parts = s.split(/[-/]/);
    if (parts.length === 3) {
      if (parts[0].length === 4) {
        return `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
      }
      return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
    }
  }
  return s;
};

const getTasaLabel = (tipoTasa?: number | null): string => {
  switch (tipoTasa) {
    case 1:
      return "TEA";
    case 2:
      return "TNA";
    case 3:
      return "TEM";
    case 4:
      return "TNM";
    default:
      return "TEA";
  }
};

const getTipoPeriodoLabel = (tipo?: number | null): string => {
  switch (tipo) {
    case 1:
      return "Mensual";
    case 2:
      return "Trimestral";
    case 3:
      return "Semestral";
    case 4:
      return "Anual";
    default:
      return "Mensual";
  }
};

const calcPeriodicidadSingle = (
  cuotas: any[],
  defaultPeriodo?: number,
): string => {
  const cuotasConPago = cuotas.filter((c) => c.periodo !== 0);
  let periodicidad = getTipoPeriodoLabel(defaultPeriodo);
  if (cuotasConPago.length >= 2) {
    const c1 = cuotasConPago[0];
    const c2 = cuotasConPago[1];
    if (c1.fecha && c2.fecha) {
      const p1 = String(c1.fecha).split("/");
      const p2 = String(c2.fecha).split("/");
      if (p1.length === 3 && p2.length === 3) {
        const d1 = new Date(Number(p1[2]), Number(p1[1]) - 1, Number(p1[0]));
        const d2 = new Date(Number(p2[2]), Number(p2[1]) - 1, Number(p2[0]));
        const diffDays = Math.round(
          (d2.getTime() - d1.getTime()) / (1000 * 3600 * 24),
        );
        if (diffDays <= 35) periodicidad = "Mensual";
        else if (diffDays <= 95) periodicidad = "Trimestral";
        else if (diffDays <= 200) periodicidad = "Semestral";
        else periodicidad = "Anual";
      }
    }
  }
  return periodicidad;
};

const calcPeriod = (
  from: string,
  to: string,
): { years: number; months: number; days: number } | null => {
  if (!from || !to || from === "-" || to === "-") return null;
  const fp = from.split("/").map(Number);
  const tp = to.split("/").map(Number);
  if (fp.length !== 3 || tp.length !== 3) return null;
  let [d1, m1, y1] = fp;
  let [d2, m2, y2] = tp;
  if ([d1, m1, y1, d2, m2, y2].some((n) => isNaN(n) || n <= 0)) return null;

  // Ajuste de días: si d2 < d1 retrocedemos un mes y sumamos los días del mes anterior
  if (d2 < d1) {
    m2 -= 1;
    if (m2 < 1) {
      m2 = 12;
      y2 -= 1;
    }
    // días en el mes retrocedido (respetando bisiestos)
    const daysInPrevMonth = new Date(y2, m2, 0).getDate(); // day=0 da el último día del mes anterior
    d2 += daysInPrevMonth;
  }

  // Ajuste de meses
  if (m2 < m1) {
    m2 += 12;
    y2 -= 1;
  }

  const years = y2 - y1;
  const months = m2 - m1;
  const days = d2 - d1;

  if (
    years < 0 ||
    (years === 0 && months < 0) ||
    (years === 0 && months === 0 && days < 0)
  )
    return null;
  return { years, months, days };
};

const plazoLabel = (from: string | null, to: string | null): string => {
  if (!from || !to || from === "-" || to === "-") return "-";
  const p = calcPeriod(from, to);
  if (!p) return "-";

  const parts: string[] = [];
  if (p.years > 0) parts.push(`${p.years}  ${p.years === 1 ? "año" : "años"}`);
  if (p.months > 0)
    parts.push(`${p.months} ${p.months === 1 ? "mes" : "meses"}`);
  if (p.days > 0) parts.push(`${p.days}   ${p.days === 1 ? "día" : "días"}`);

  if (parts.length === 0) return "0 días";
  if (parts.length === 1) return parts[0].trim();
  return (
    parts
      .slice(0, -1)
      .map((s) => s.trim())
      .join(", ") +
    " y " +
    parts[parts.length - 1].trim()
  );
};

export const useEmissionDetail = (investorId: string, mnemonic: string) => {
  const router = useRouter();

  const { data: emision, isLoading: isEmisionLoading } =
    useEmisionDetalleQuery(mnemonic);
  const { data: investors = [] } = useInversionistasPosicionQuery("", "1");

  const investorName = useMemo(() => {
    return investors.find((i) => i.id === investorId)?.name ?? investorId;
  }, [investors, investorId]);

  const moneda = emision?.moneda ?? "Soles";
  const comisionMoneda = emision?.comisionMoneda;
  const monedaSymbol =
    moneda.toLowerCase().includes("dolar") || moneda.toUpperCase() === "USD"
      ? "US$"
      : "S/.";

  const { data: consolidado = [], isLoading: isConsolidadoLoading } =
    useCronogramaConsolidadoQuery(mnemonic, moneda, comisionMoneda);

  const { data: historicoRaw = [] } = useCronogramaHistoricoQuery(mnemonic);

  const historico = useMemo(() => {
    if (!historicoRaw || !Array.isArray(historicoRaw)) return [];
    return adaptCronogramaConsolidado(historicoRaw, moneda, comisionMoneda);
  }, [historicoRaw, moneda, comisionMoneda]);

  const { data: versiones = [] } = useCronogramaVersionesQuery(mnemonic);

  const versionesDisponibles = useMemo(() => {
    if (versiones.length) return versiones;
    return [
      {
        version: 0,
        serie: "",
        estado: "VIGENTE" as const,
        fechaInicio: "",
        fechaFin: "",
        cantidadCuotas: consolidado.length,
      },
    ];
  }, [consolidado.length, versiones]);

  const [versionSeleccionada, setVersionSeleccionada] = useState(0);
  const maximaVersionConocida = useRef<number | null>(null);
  const versionActual =
    versionesDisponibles.find((item) => item.version === versionSeleccionada) ??
    versionesDisponibles[0];
  const esVersionVigente = versionActual?.estado === "VIGENTE";

  useEffect(() => {
    maximaVersionConocida.current = null;
    setVersionSeleccionada(0);
  }, [mnemonic]);

  useEffect(() => {
    if (!versionesDisponibles.length) return;
    const vigente = versionesDisponibles.find(
      (item) => item.estado === "VIGENTE",
    );
    const maximaVersion = Math.max(
      ...versionesDisponibles.map((item) => item.version),
    );
    const seDescubrioNuevaVersion =
      maximaVersionConocida.current == null ||
      maximaVersion > maximaVersionConocida.current;

    setVersionSeleccionada((actual) => {
      const actualExiste = versionesDisponibles.some(
        (item) => item.version === actual,
      );
      if (seDescubrioNuevaVersion || !actualExiste) {
        return vigente?.version ?? maximaVersion;
      }
      return actual;
    });
    maximaVersionConocida.current = maximaVersion;
  }, [versionesDisponibles]);

  const activePeriods = esVersionVigente
    ? consolidado
    : historico.filter(
        (period) =>
          String(period.raw?.seri ?? "").trim() ===
          String(versionActual?.serie ?? "").trim(),
      );

  const isLoading = isEmisionLoading || isConsolidadoLoading;

  const details: EmissionDetail | null = useMemo(() => {
    if (!emision) return null;

    const valorNom = emision.valorNominal ?? 0;
    const cantValores = emision.cantidadValores ?? 1;
    const montoTot = emision.totalEmision ?? valorNom * cantValores;
    const tasaVal = emision.tasa ?? 0;
    const tasaTipoStr = getTasaLabel(emision.tipoTasa);

    const fechaGeneracionVal =
      activePeriods.length > 0 && activePeriods[0].fecha
        ? formatDateDDMMYYYY(activePeriods[0].fecha)
        : formatDateDDMMYYYY(emision.fechaEmision);

    const cuotasConPago = activePeriods.filter((c) => c.periodo !== 0);
    const totalPeriodos = cuotasConPago.length || emision.cantidadPeriodos || 0;

    const fInicio =
      activePeriods.length > 0 && activePeriods[0].fecha
        ? formatDateDDMMYYYY(activePeriods[0].fecha)
        : formatDateDDMMYYYY(emision.fechaEmision);

    const fFin =
      activePeriods.length > 0 && activePeriods[activePeriods.length - 1].fecha
        ? formatDateDDMMYYYY(activePeriods[activePeriods.length - 1].fecha)
        : formatDateDDMMYYYY(emision.fechaVencimiento);

    const periodicidad = calcPeriodicidadSingle(
      activePeriods,
      emision.cantidadPeriodos,
    );
    const plazoStr = plazoLabel(fInicio, fFin);

    return {
      montoEmision: `${monedaSymbol} ${montoTot.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      plazo: plazoStr,
      valorNominal: `${monedaSymbol} ${valorNom.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      periodos: String(totalPeriodos),
      monedaEmision:
        moneda.toLowerCase().includes("dolar") || moneda.toUpperCase() === "USD"
          ? "Dólares"
          : "Soles",
      cantidadBonos: String(cantValores),
      tasaTea: `${tasaVal}% (${tasaTipoStr})`,
      fechaInicio: fInicio,
      fechaGeneracion: fechaGeneracionVal,
      fechaFin: fFin,
      periodicidad: periodicidad,
    };
  }, [emision, activePeriods, monedaSymbol, moneda]);

  const handleBack = () => {
    router.push(`/intranet/gestion-emisiones/inversionista/${investorId}`);
  };

  return {
    emision,
    details,
    investorName,
    versionesDisponibles,
    versionSeleccionada,
    setVersionSeleccionada,
    isLoading,
    handleBack,
  };
};
