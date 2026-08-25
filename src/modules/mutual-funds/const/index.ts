import { RegisterRequestFormSchema } from "../modules/register-request/schema/register-request.schema";
import { FilterSubscriptionSchema } from "../modules/subscription/schema/subscription-request.schema";


export const INGRESO_CONSULTA_ROUTES = {
  listado: "/intranet/fondos-mutuos/suscripciones-ingreso-consulta",
  registrar: "/intranet/fondos-mutuos/suscripciones-ingreso-consulta/registrar",
  depositos: "/intranet/fondos-mutuos/suscripciones-ingreso-consulta/depositos",
  tesoreria: "/intranet/fondos-mutuos/suscripciones-tesoreria",
  legal: "/intranet/fondos-mutuos/suscripciones-legal",
}


export const TABLE_SUBSCRIPTION_COLUMNS = [
  {
    id: "codRegistro",
    label: "Código de Registro",
    width: "120px"
  },
  {
    id: "codSuscripcion",
    label: "Código de Certificado",
    width: "180px"
  },
  {
    id: "fechaRegistro",
    label: "Fecha/Hora de registro",
    width: "180px"
  },
  {
    id: "participe",
    label: "Partícipe",
    width: "180px"
  },
  {
    id: "codFondo",
    label: "Fondo Mutuo",
    width: "180px"
  },
  {
    id: "importeSuscripcion",
    label: "Importe",
    width: "120px"
  },
  {
    id: "estadoSuscripcion",
    label: "Estado",
    width: "200px"
  },
  {
    id: "preConfirmar",
    label: "Pre confirmar",
    width: "120px"
  },
  {
    id: "obsContrato",
    label: "Observar contrato",
    width: "120px"
  },
  {
    id: "verDocumentoFirmado",
    label: "Ver documento firmado",
    width: "180px"
  },
]

/** Columna adicional solo para el panel Suscripciones | Tesorería */
const CANAL_COLUMN = {
  id: "canal",
  label: "Canal",
  width: "120px"
};

/** Suscripciones | Tesorería: misma tabla base + columna "Canal" (después de "Estado") */
export const TABLE_SUBSCRIPTION_COLUMNS_TESORERIA = [
  ...TABLE_SUBSCRIPTION_COLUMNS.slice(0, 7),
  CANAL_COLUMN,
  ...TABLE_SUBSCRIPTION_COLUMNS.slice(7),
];

export const TABLE_DEPOSITS_INDIVIDUAL_COLUMNS = [
  {
    id: "nroOpe",
    label: "Nro Ope.",
    width: "120px"
  },
  {
    id: "cuenta",
    label: "Cuenta",
    width: "120px"
  },
  {
    id: "banco",
    label: "Banco",
    width: "120px"
  },
  {
    id: "forma",
    label: "Forma",
    width: "80px"
  },
  {
    id: "importe",
    label: "Importe",
    width: "80px"
  },
  {
    id: "moneda",
    label: "Moneda",
    width: "80px"
  },
  {
    id: "verDoc",
    label: "Ver documento",
    width: "80px"
  },
  {
    id: "accion",
    label: "Acción",
    width: "80px"
  }
]

export const STATUS_ACTIONS = {
  anulado: "4",   // ANULADO
  preAprobado: "3", // POR CONFIRMAR
  aprobadoTesoreria: "2",   // CONFIRMADO
  registrado: "1",  // REGISTRADO
  atendido: "5",   // ATENDIDO
  observadoLegal: "7",
  aprobadoLegal: "6",
  porDevolver: "8", // POR DEVOLVER (flujo digital)
  devuelto: "9"     // DEVUELTO (flujo digital)
}

export const getToday = () => {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();

  return `${yyyy}-${mm}-${dd}`;
};

export const DEFAULT_VALUES_FILTER_SUBSCRIPTION: FilterSubscriptionSchema =
{
  investmentFund: "",
  registerDate: "",
  participant: "",
  status: "",
  canal: "TODOS"
};

export const DEFAULT_VALUES_REGISTER_REQUEST: RegisterRequestFormSchema =
{
  investmentFund: "",
  participant: "",
  currency: "",
  investmentAmount: "0",
  official: "",
};

export const DEFAULT_VALUES_DEPOSIT_REQUEST = {
  bankCode: "",
  depositType: "",
  amount: "0",
  currency: "",
  operationNumber: null,
  fileExt: "",
  file: null
}


export const INVESTMENT_STATUS_TEXT_STYLES = {
  "1": "#6C1511",   //REGISTRADO
  "2": "#0D34BF",   //CONFIRMADO
  "3": "#BC8107",   //POR CONFIRMAR
  "4": "#303030",   //ANULADO
  "5": "#008428",   //ATENDIDO
  "8": "#D54910",   //POR DEVOLVER (digital)
  "9": "#008428",   //DEVUELTO (digital)
}

export const INVESTMENT_STATUS_BG_STYLES = {
  "1": "#FCEAE9",   //REGISTRADO
  "2": "#E7ECFC",   //CONFIRMADO
  "3": "#FFF2D9",   //POR CONFIRMAR
  "4": "#F5F5F5",   //ANULADO
  "5": "#E6F3EA",   //ATENDIDO
  "8": "#FFFFFF",   //POR DEVOLVER (digital, outlined)
  "9": "#FFFFFF",   //DEVUELTO (digital, outlined)
}

/** Borde del badge de estado (solo estados "outlined": fondo blanco + contorno) */
export const INVESTMENT_STATUS_BORDER_STYLES = {
  "8": "#D54910",   //POR DEVOLVER (digital)
  "9": "#008428",   //DEVUELTO (digital)
}

/* ===========================================================
 * Flujo digital - Suscripciones | Tesorería
 * =========================================================== */

export const CANAL_VALUES = {
  TODOS: "TODOS",
  DIGITAL: "DIGITAL",
  TRADICIONAL: "TRADICIONAL",
} as const;

/** Opciones en duro del filtro "Canal" (Suscripciones | Tesorería) */
export const CANAL_FILTER_OPTIONS = [
  { value: CANAL_VALUES.TODOS, label: "TODOS" },
  { value: CANAL_VALUES.DIGITAL, label: "DIGITAL" },
  { value: CANAL_VALUES.TRADICIONAL, label: "TRADICIONAL" },
];

/** Monto mínimo del método "Validar Monto" (verde si monto > MONTO_MINIMO_VALIDACION) */
export const MONTO_MINIMO_VALIDACION = 10000;

/**
 * Mapeo Estado (descEstSuscripcion de la fila) -> modo del popup digital.
 * Solo aplica cuando canal === "DIGITAL". Estados no mapeados
 * mantienen el comportamiento actual (ModalInvestmentInfo).
 */
export const DIGITAL_MODE_BY_STATUS: Record<string, "VALIDACION" | "CONSULTA" | "DEVOLUCION" | "REGISTRO"> = {
  "POR CONFIRMAR": "VALIDACION",
  "CONFIRMADO": "CONSULTA",
  "ANULADO": "CONSULTA",
  "POR DEVOLVER": "DEVOLUCION",
  "DEVUELTO": "CONSULTA",
  "REGISTRADO": "REGISTRO",
  "ATENDIDO": "REGISTRO",
  "EN TRANSITO": "CONSULTA",
  "LIQUIDADA": "CONSULTA",
};

/**
 * Valores fijos del SERVICIO_6 (insertarDeposito) al presionar "Devolver"
 * en el flujo digital (Flujos Nuevos - parte 3).
 */
export const DIGITAL_RETURN_DEPOSIT_DEFAULTS = {
  codigoDeposito: "0",
  codigoBanco: "1",
  nroOperacion: "456-789-4546-8789",
  codigoForma: "1",
} as const;
