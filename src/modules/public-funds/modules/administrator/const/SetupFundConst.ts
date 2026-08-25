import dayjs from "dayjs"

export const SETUP_TAB = {
  GENERAL_CONFIG: { ID: '1', TEXT: '1. Configuración General' },
  COMMISSIONS: { ID: '2', TEXT: '2. Comisiones' },
  OTHER_CONFIGS: { ID: '3', TEXT: '3. Otras Configuraciones' }
}

export const REGIMEN_TYPE = {
  SIMPLIFIED: { ID: 'S', TEXT: 'Simplificado' },
  GENERAL: { ID: 'G', TEXT: 'General' },
  ALL: { ID: 'T', TEXT: 'Todos' }
}

export const CURRENCIES = {
  SOLES: { ID: "1", TEXT: 'Soles', ISOCODE: "PEN" },
  DOLARES: { ID: "2", TEXT: 'Dólares', ISOCODE: "USD" }
}

export const PAYMENT_FREQUENCY = {
  MENSUAL: { ID: "1", TEXT: "Mensual" },
  BIMESTRAL: { ID: "2", TEXT: "Bimestral" },
  TRIMESTRAL: { ID: "3", TEXT: "Trimestral" },
  SEMESTRAL: { ID: "6", TEXT: "Semestral" },
  ANUAL: { ID: "12", TEXT: "Anual" },
  BIENAL: { ID: "24", TEXT: "Bienal" },
  TRIENAL: { ID: "36", TEXT: "Trienal" },
  CUATRIENAL: { ID: "48", TEXT: "Cuatrienal" },
  QUINQUENAL: { ID: "60", TEXT: "Quinquenal" }
}

export const HEADERCOL_GENCONFIG_TABLE = [
  {
    id: "fundCode",
    label: "Código",
    width: "100px"
  },
  {
    id: "fund",
    label: "Fondo",
    width: "280px"
  },
  {
    id: "currency",
    label: "Moneda",
    width: "100px"
  },
  {
    id: "teaPreOpe",
    label: "TEA Preoperativa",
    width: "125px"
  },
  {
    id: "teaOpe",
    label: "TEA Operativa",
    width: "125px"
  },
  {
    id: "plazo",
    label: "Plazo (meses)",
    width: "100px"
  },
  {
    id: "frequency",
    label: "Frecuencia Utilidades (meses)",
    width: "150px"
  },
  {
    id: "dateIniPreope",
    label: "Fecha Inicio Preoperativa",
    width: "180px"
  },
  {
    id: "dateIniOpe",
    label: "Fecha Inicio Operativa",
    width: "180px"
  },
  {
    id: "minQuotes",
    label: "Cuotas Mínimas",
    width: "110px"
  },
  {
    id: "dateLimitSim",
    label: "Fecha Límite Simulador",
    width: "180px"
  },
  {
    id: "action",
    label: "Acción",
    width: "100px"
  }
]

export const HEADERCOL_COMMISSIONS_TABLE = [
  {
    id: "fundCode",
    label: "Código",
    width: "100px",
    colSpan: 1,
    rowSpan: 2
  },
  {
    id: "fund",
    label: "Fondo",
    width: "270px",
    colSpan: 1,
    rowSpan: 2
  },
  {
    id: "tipoCambioBvl",
    label: "Tipo Cambio BVL",
    width: "180px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "commSab",
    label: "Comisión SAB S.A.",
    width: "160px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "emisionPoliza",
    label: "Emisión Póliza y Otros",
    width: "180px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "arancel",
    label: "Arancel CONASEV",
    width: "160px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "commBVL",
    label: "Comisión BVL",
    width: "160px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "commCavali",
    label: "Comisión CAVALI",
    width: "160px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "fondoLiqui",
    label: "Fondo de Liquidación",
    width: "170px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "fondoGarantia",
    label: "Fondo de Garantía",
    width: "170px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "igvComisiones",
    label: "IGV Sobre Comisiones",
    width: "170px",
    colSpan: 2,
    rowSpan: 1
  },
  {
    id: "action",
    label: "Acción",
    width: "100px",
    colSpan: 1,
    rowSpan: 2
  }
]

export const HEADERCOL_OTHERCONFIG_TABLE = [
  {
    id: "fundCode",
    label: "Código",
    width: "80px"
  },
  {
    id: "fund",
    label: "Fondo (FONSF86)",
    width: "270px"
  },
  {
    id: "infoComple",
    label: "Información Complementaria",
    width: "125px"
  },
  {
    id: "cronoPago",
    label: "Cronograma de Pagos",
    width: "125px"
  },
  {
    id: "coloc",
    label: "Colocaciones",
    width: "400px"
  },
  {
    id: "plazoPerm",
    label: "Plazo Permanencia (Bloque Final)",
    width: "120px"
  }
]

export const INITIAL_VALUES_URL = {
  page: 1,
  size: 5,
};

export const INITIAL_VALUES_GENCONFIG = {
  invFundCode: "",
  invFundName: "",
  currency: "",
  teaPreOpe: "",
  teaOpe: "",
  periodStay: "",
  periodicity: "",
  utilFrequency: "",
  iniPreopeDate: dayjs(new Date()).format("YYYY-MM-DD"),
  iniOpeDate: dayjs(new Date()).format("YYYY-MM-DD"),
  limitSimDate: dayjs(new Date()).format("YYYY-MM-DD"),
  minQuotes: ""
}

export const INITIAL_VALUES_COMMCONFIG = {
  invFundCode: "",
  invFundName: "",
  factorTcBVL: "0",
  valorTcBVL: "0",
  factorCommSAB: "0",
  valorCommSAB: "0",
  factorEmiPoliza: "0",
  valorEmiPoliza: "0",
  factorConasev: "0",
  valorConasev: "0",
  factorCommBvl: "0",
  valorCommBvl: "0",
  factorCavali: "0",
  valorCavali: "0",
  factorFondoLiq: "0",
  valorFondoLiq: "0",
  factorFondoGarnt: "0",
  valorFondoGarnt: "0",
  factorIgvComm: "0",
  valorIgvComm: "0",
}