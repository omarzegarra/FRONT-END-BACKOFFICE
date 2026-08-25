const tipoMonedaMap: Record<string, string> = {
  "1": "soles",
  "2": "usd",
};

const tipoMonedaFromBackend: Record<string, string> = {
  SOL: "1",
  USD: "2",
  Soles: "1",
  Dolares: "2",
  Dólares: "2",
  soles: "1",
  dolares: "2",
};

const tipoTasaMap: Record<string, string> = {
  "1": "TEA",
  "2": "TNA",
  "3": "TEM",
  "4": "TNM",
};

const periodicidadMap: Record<string, string> = {
  "1": "mensual",
  "2": "trimestral",
  "3": "semestral",
  "4": "anual",
};

const sistemaAmortizacionMap: Record<string, string> = {
  FR: "frances",
  AL: "aleman",
  AM: "americano",
  CO: "coril",
  PE: "excel",
};

const pickField = (obj: any, ...keys: string[]): any => {
  if (!obj) return undefined;
  for (const key of keys) {
    if (obj[key] !== undefined && obj[key] !== null) return obj[key];
  }
  return undefined;
};

const toStr = (val: any): string => {
  if (val === undefined || val === null) return "";
  return String(val).trim();
};

const toDateOnly = (value: unknown): string | null => {
  if (!value) return null;

  if (typeof value === "string") {
    const isoMatch = value.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];

    const [day, month, year] = value.split("/");
    if (day && month && year) {
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
    return null;
  }

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return null;
};

const normalizeEstado = (estado: string | null | undefined): string => {
  switch ((estado ?? "").trim()) {
    case "Autorizado":
      return "Vigente";
    case "Pendiente":
      return "Pendiente";
    case "Rechazado":
      return "Rechazado";
    default:
      return estado || "Pendiente";
  }
};

export const adaptGetEmisiones = (response: any) => ({
  data: response.detalle.map((item: any) => ({
    id: item.codEmision?.trim(),
    emision: item.codEmision?.trim(),
    moneda: item.moneda,
    emisor: item.emisor,
    tipoInstrumento: item.instrumento,
    valores: item.valor,
    valorNominal: Number(item.valorNominal),
    tasaTea: item.tasa,
    tipoTasa: tipoTasaMap[String(item.tipoTasa)] || "",
    fechaEmision: item.fecEmision,
    fechaVcto: item.fecVencimiento,
    estado: normalizeEstado(item.estado),
  })),
  total: response.longitud,
});

export const adaptEmisionPayload = (
  formData: any,
  inversionistas: any[],
  codpatrim: string,
  usuario: string,
) => ({
  datosEmision: {
    tipoMoneda: formData.tipoMoneda,
    emisor: formData.emisor,
    tipoInstrumento: formData.tipoInstrumento,
    cantidadValores: Number(formData.cantidadValores),
    valorNominal: Number(formData.valorNominal),
    totalEmision: Number(formData.totalEmision),
    tipoTasa: formData.tipoTasa,
    porcentajeTasa: Number(formData.porcentajeTasa),
    precioColocacion:
      formData.precioColocacion !== "" && formData.precioColocacion != null
        ? Number(formData.precioColocacion)
        : null,
    fechaEmision: toDateOnly(formData.fechaEmision),
    comision: formData.usaComisionAdministrativa
      ? {
          tipoMoneda:
            tipoMonedaMap[formData.tipoMonedaComision] ??
            formData.tipoMonedaComision,
          monto: Number(formData.comisionAdministracion),
        }
      : null,
    nuevaSerieEmisor: formData.nuevaSerieEmisor,
    serieEmisor: formData.serieEmisor,
    configuracionCronograma: {
      sistemaAmortizacion: formData.sistemaAmortizacion,
      tipoFechaPago:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.tipoFechaPago,
      periodicidadPago:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.periodicidadPago,
      cantidadPeriodos: Number(formData.cantidadPeriodos),
      periodoInicioInteres: Number(formData.periodoInicioInteres) || 1,
      diaFijo:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.tipoFechaPago === "fijo" &&
              formData.diaFijo !== "" &&
              formData.diaFijo != null &&
              Number(formData.diaFijo) > 0
            ? formData.diaFijo
            : null,
    },
    cronogramaCoril:
      formData.sistemaAmortizacion === "coril"
        ? formData.cronogramaCoril
        : null,
  },
  inversionistas: inversionistas.map((inv) => ({
    id: inv.ccli01 || inv.id,
    nombre: inv.name,
    documento: inv.documento || "",
    cantidadAsignada: Number(inv.quantity),
  })),
  codpatrim,
  usuario,
});

const parseFechaDDMMYYYY = (fecha?: string | null): string | null => {
  if (!fecha) return null;
  const parts = fecha.split("/");
  if (parts.length !== 3) return null;
  const [dd, mm, yyyy] = parts;
  return `${yyyy}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
};

export const adaptDetalleToFormData = (
  detalle: any,
  inversionistas: any[] = [],
) => {
  const monedaRaw = toStr(
    pickField(detalle, "moneda", "CMON02", "cMON02", "monedaTexto"),
  );
  const tipoMonedaValue = tipoMonedaFromBackend[monedaRaw] || "";

  const tipoTasaRaw = pickField(detalle, "tipoTasa", "TTAS24", "tTAS24");
  const tipoTasaValue =
    tipoTasaRaw != null && tipoTasaRaw !== ""
      ? tipoTasaMap[String(tipoTasaRaw)] || ""
      : "";

  const tipoPeriodoRaw = pickField(detalle, "tipoPeriodo", "TPER02", "tPER02");
  const periodicidadValue =
    tipoPeriodoRaw != null && tipoPeriodoRaw !== ""
      ? periodicidadMap[String(tipoPeriodoRaw)] || ""
      : "";

  const sistAmortRaw = toStr(
    pickField(detalle, "SIST08", "sIST08", "sist08", "sistemaAmortizacion"),
  );
  const sistemaAmortValue = sistemaAmortizacionMap[sistAmortRaw] || "";

  const cantidadValores = Number(
    pickField(detalle, "cantidadValores", "CTID24", "cTID24") || 0,
  );
  const valorNominal = Number(
    pickField(detalle, "valorNominal", "VNOM24", "vNOM24") || 0,
  );

  const codEmisorRaw = toStr(
    pickField(detalle, "codEmisor", "CEMI02", "cEMI02"),
  );
  const emisorValue = codEmisorRaw;

  const serieEmisorRaw = pickField(
    detalle,
    "serieEmisor",
    "NEMI446",
    "nEMI446",
  );
  const serieEmisorValue =
    serieEmisorRaw != null && serieEmisorRaw !== ""
      ? String(serieEmisorRaw)
      : "";
  const nuevaSerieEmisorValue = serieEmisorValue ? 0 : 1;

  const comisionRaw = pickField(detalle, "COMI08", "cOMI08", "comi08");
  const comisionValue =
    comisionRaw != null && comisionRaw !== "" && !isNaN(Number(comisionRaw))
      ? Number(comisionRaw)
      : ("" as any);

  const tipoInstrumentoRaw = toStr(
    pickField(detalle, "siglaInstrumento", "TINS04", "tINS04"),
  );
  const aplicaPrecioColocacion =
    sistemaAmortValue !== "coril" &&
    (tipoInstrumentoRaw === "Q" || tipoInstrumentoRaw === "D");
  const precioColocacionRaw = pickField(
    detalle,
    "precioColocacion",
    "PRECIOCOL",
  );
  const precioColocacionValue = !aplicaPrecioColocacion
    ? ("" as any)
    : precioColocacionRaw != null &&
        precioColocacionRaw !== "" &&
        Number(precioColocacionRaw) > 0
      ? Number(precioColocacionRaw)
      : ("" as any);

  const investors = (inversionistas || []).map((inv) => {
    const ccli = pickField(inv, "ccli01", "codCliente", "CCLI01") ?? "";
    const ndoc = pickField(inv, "ndoc01", "documentoIdentidad", "NDOC01") ?? "";
    const nombre = toStr(
      pickField(inv, "nombreInversionista", "nombre", "NOMBRE"),
    );
    const cantidad = Number(
      pickField(inv, "cantidadValores", "cantidadAsignada", "CANT_VAL") || 0,
    );
    return {
      id: `${ccli}-${ndoc}`,
      ccli01: String(ccli).trim(),
      name: nombre || "Sin Nombre",
      documento: String(ndoc).trim(),
      quantity: cantidad,
    };
  });

  const formData = {
    tipoMoneda: tipoMonedaValue,
    emisor: emisorValue,
    tipoInstrumento: tipoInstrumentoRaw,
    cantidadValores: cantidadValores || ("" as any),
    valorNominal: valorNominal || ("" as any),
    totalEmision: cantidadValores * valorNominal || ("" as any),
    tipoTasa: tipoTasaValue,
    porcentajeTasa:
      Number(pickField(detalle, "tasa", "RANU24", "rANU24") || 0) ||
      ("" as any),
    precioColocacion: precioColocacionValue,
    fechaEmision: parseFechaDDMMYYYY(toStr(pickField(detalle, "fechaEmision"))),
    nuevaSerieEmisor: nuevaSerieEmisorValue,
    serieEmisor: serieEmisorValue,
    tipoMonedaComision: (() => {
      const comisionMonedaRaw = pickField(
        detalle,
        "comisionMoneda",
        "COMISION_MONEDA",
      );
      return comisionMonedaRaw
        ? tipoMonedaFromBackend[String(comisionMonedaRaw).trim()] ||
            tipoMonedaValue
        : tipoMonedaValue;
    })(),
    usaComisionAdministrativa: Number(comisionValue) > 0,
    comisionAdministracion:
      Number(comisionValue) > 0 ? comisionValue : ("" as any),
    sistemaAmortizacion: sistemaAmortValue,
    tipoFechaPago: (() => {
      const raw = toStr(
        pickField(detalle, "tdia02", "TDIA02", "tDIA02", "tipoDiaPago"),
      );
      if (raw === "1") return "dias habiles";
      if (raw === "2") return "cada 30 dias";
      return "fijo";
    })(),
    periodicidadPago: periodicidadValue,
    cantidadPeriodos:
      Number(pickField(detalle, "cantidadPeriodos", "CPER02", "cPER02") || 0) ||
      ("" as any),
    periodoInicioInteres:
      Number(
        pickField(detalle, "periodoInicioInteres", "PINIINT02", "pINIINT02"),
      ) || 1,
    diaFijo: (() => {
      const raw = pickField(detalle, "diaPago", "DPAG02", "dPAG02");
      const val = raw != null ? Number(raw) : 0;
      return val > 0 ? String(val) : "";
    })(),
    cronogramaCoril: null,
    cronogramaCorilArchivoNombre: "",
    cronogramaCorilHuella: "",
    investors,
  };

  return formData;
};

export const adaptPutEmisionPayload = (
  formData: any,
  inversionistas: any[],
  codpatrim: string,
  usuario: string,
) => ({
  datosEmision: {
    tipoMoneda: formData.tipoMoneda,
    emisor: formData.emisor,
    tipoInstrumento: formData.tipoInstrumento,
    cantidadValores: Number(formData.cantidadValores),
    valorNominal: Number(formData.valorNominal),
    totalEmision: Number(formData.totalEmision),
    tipoTasa: formData.tipoTasa,
    porcentajeTasa: Number(formData.porcentajeTasa),
    precioColocacion:
      formData.precioColocacion !== "" && formData.precioColocacion != null
        ? Number(formData.precioColocacion)
        : null,
    fechaEmision: toDateOnly(formData.fechaEmision),
    comision: formData.usaComisionAdministrativa
      ? {
          tipoMoneda:
            tipoMonedaMap[formData.tipoMonedaComision] ??
            formData.tipoMonedaComision,
          monto: Number(formData.comisionAdministracion),
        }
      : null,
    nuevaSerieEmisor: formData.nuevaSerieEmisor ?? 0,
    serieEmisor: formData.serieEmisor,
    configuracionCronograma: {
      sistemaAmortizacion: formData.sistemaAmortizacion,
      tipoFechaPago:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.tipoFechaPago,
      periodicidadPago:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.periodicidadPago,
      cantidadPeriodos: Number(formData.cantidadPeriodos),
      periodoInicioInteres: Number(formData.periodoInicioInteres) || 1,
      diaFijo:
        formData.sistemaAmortizacion === "coril"
          ? null
          : formData.tipoFechaPago === "fijo" &&
              formData.diaFijo !== "" &&
              formData.diaFijo != null &&
              Number(formData.diaFijo) > 0
            ? formData.diaFijo
            : null,
    },
    cronogramaCoril:
      formData.sistemaAmortizacion === "coril"
        ? formData.cronogramaCoril
        : null,
  },
  inversionistas: inversionistas.map((inv) => ({
    id: inv.ccli01 || inv.id,
    nombre: inv.name,
    documento: inv.documento || "",
    cantidadAsignada: Number(inv.quantity),
  })),
  codpatrim,
  usuario,
});
