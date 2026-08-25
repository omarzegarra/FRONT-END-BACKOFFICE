import dayjs from "dayjs";
import { RegisterRequestFormSchema } from "../modules/register-request/schema/register-request.schema";
import { FilterSubscriptionSchema } from "../modules/subscription/schema/subscription-request.schema";
import { IFundExpConfigDto } from "../modules/adm-fund-expiration/interfaces/fund-expiration.interface";
import { ComponentType } from "react";
import { ManageRenovationSAF } from "../modules/adm-fund-expiration/ui/ModalRenovationSAF/ManageRenovationSAF";
import { ModalFormRenov3420 } from "../modules/adm-fund-expiration/ui/FormRenovation3420/ModalFormRenov3420";

export const PLACEMENT_TYPE = {
  propio: "P",
  tercero: "T"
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
  investmentDate: getToday(),
  participant: "",
  status: "",
  placementType: PLACEMENT_TYPE.propio
};

export const TABLE_SUBSCRIPTION_COLUMNS_PROPIO = [
  {
    id: "codRegistro",
    label: "Código de Registro",
    width: "120px"
  },
  {
    id: "processOriginFund",
    label: "Proceso",
    width: "130px"
  },
  {
    id: "originFund",
    label: "Fondo Proviene",
    width: "180px"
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
    id: "usuarioRegistro",
    label: "Usuario Registrante",
    width: "150px"
  },
  {
    id: "participe",
    label: "Partícipe",
    width: "180px"
  },
  {
    id: "codFondo",
    label: "Fondo Inversión",
    width: "180px"
  },
  {
    id: "cuotas",
    label: "Cuotas",
    width: "120px"
  },
  {
    id: "valorCuota",
    label: "Valor Cuota",
    width: "120px"
  },
  {
    id: "fechaInversion",
    label: "Fecha de inversión",
    width: "120px"
  },
  {
    id: "importeSuscripcion",
    label: "Importe",
    width: "120px"
  },
  {
    id: "moneda",
    label: "Moneda",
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
  {
    id: "cronogramaFinal",
    label: "Cronograma Final",
    width: "180px"
  }
]

export const placementTypeOptions = [
  {
    label: "Grupo Coril SAF",
    value: PLACEMENT_TYPE.propio
  },
  {
    label: "Tercero",
    value: PLACEMENT_TYPE.tercero
  }
]

export const TABLE_SUBSCRIPTION_COLUMNS_TERCERO = [
  {
    id: "codRegistro",
    label: "Código de Registro",
    width: "120px"
  },
  {
    id: "processOriginFund",
    label: "Proceso",
    width: "130px"
  },
  {
    id: "originFund",
    label: "Fondo Proviene",
    width: "180px"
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
    id: "usuarioRegistro",
    label: "Usuario Registrante",
    width: "150px"
  },
  {
    id: "participe",
    label: "Partícipe",
    width: "180px"
  },
  {
    id: "codFondo",
    label: "Fondo Inversión",
    width: "180px"
  },
  {
    id: "cuotas",
    label: "Cuotas",
    width: "120px"
  },
  {
    id: "valorCuota",
    label: "Valor Cuota",
    width: "120px"
  },
  {
    id: "fechaInversion",
    label: "Fecha de inversión",
    width: "120px"
  },
  {
    id: "importeSuscripcion",
    label: "Importe",
    width: "120px"
  },
  {
    id: "moneda",
    label: "Moneda",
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
  {
    id: "ordenSAB",
    label: "Orden SAB",
    width: "180px"
  },
  {
    id: "cronogramaFinal",
    label: "Cronograma Final",
    width: "180px"
  }
]

// ESTADOS DE LA SUSCRIPCION
export const STATUS_ACTIONS = {
  anulado: "4",   // ANULADO
  preAprobado: "3", // POR CONFIRMAR
  aprobadoTesoreria: "2",   // CONFIRMADO
  registrado: "1",  // REGISTRADO
  atendido: "5",   // ATENDIDO
  observadoLegal: "7",
  aprobadoLegal: "6"
}

export const TABLE_DEPOSITS_COLUMNS = [
  {
    id: "banco",
    label: "Banco",
    width: "120px"
  },
  {
    id: "forma",
    label: "Forma",
    width: "120px"
  },
  {
    id: "importe",
    label: "Importe",
    width: "120px"
  },
  {
    id: "moneda",
    label: "Moneda",
    width: "80px"
  },
  {
    id: "acciones",
    label: "Acciones",
    width: "80px"
  }
]


export const DEFAULT_VALUES_REGISTER_REQUEST: RegisterRequestFormSchema =
{
  investmentFund: "",
  comissions: "0",
  investmentDate: "",
  participant: "",
  placementType: PLACEMENT_TYPE.propio,
  currency: "",
  depositAmount: "0",
  hasExtraInvestment: false,
  investmentAmount: "0",
  official: "",
  paymentOrigin: "",
  quotas: null,
  quotaValue: null,
  quotasMin: null,
  investedQuotas: null,
  operationType: "",
  availableQuotas: null,
  paymentOriginDetails: ""
};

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

export const DEFAULT_VALUES_DEPOSIT_REQUEST = {
  bankCode: "",
  depositType: "",
  amount: "0",
  currency: "",
  operationNumber: null,
  fileExt: "",
  file: null
}

export const INGRESO_CONSULTA_ROUTES = {
  listado: "/intranet/fondos-publicos/ingreso-consulta",
  registrar: "/intranet/fondos-publicos/ingreso-consulta/registrar",
  depositos: "/intranet/fondos-publicos/ingreso-consulta/depositos",
  consulta: "/intranet/fondos-publicos/consulta-solicitud",
  tesoreria: "/intranet/fondos-publicos/aprobacion-tesoreria",
  legal: "/intranet/fondos-publicos/aprobacion-legal",
}


export const INVESTMENT_STATUS_TEXT_STYLES = {
  "1": "#AB1B10",   //REGISTRADO
  "2": "#1D4ED8",   //CONFIRMADO
  "3": "#E3BE00",   //POR CONFIRMAR
  "4": "",   //ANULADO
  "5": "#12AC59",   //ATENDIDO
}

export const INVESTMENT_STATUS_BG_STYLES = {
  "1": "#fdeaea",   //REGISTRADO
  "2": "#DBEAFE",   //CONFIRMADO
  "3": "#FEFFD3",   //POR CONFIRMAR
  "4": "#e2e8f0",   //ANULADO
  "5": "#E7F7EE",   //ATENDIDO
}

/***************************** ADMINISTRADOR - VENCIMIENTOS  **************************/
export enum FUNDEXP_PROCESS {
  REDUCCION = '3',
  LIQUIDACION = '2',
  CONTINUIDAD = '1'
}

export const INITIAL_VALUES_FUNDEXPIRATION_FILTERS = {
  anio: "",
  mes: ""
}

export const INITIAL_VALUES_FUNDEXPIRATION_FORM = {
  fechaPago: "",
  vcVencimiento: "",
  proceso: "",
  fechaInicio: dayjs(new Date()).format('YYYY-MM-DD'),
  fechaFin: ""
}

export const INITIAL_VALUES_PAGINATION = {
  page: 1,
  size: 10
}

export const TYPE_CATALOG_FUNDEXP = {
  PROCESO: 'PROCESO',
  DECISION: 'DECISION',
  FORMA: 'FORMA'
}

export const FUNDEXPIRATION_STATUS_TEXT_STYLES = {
  "1": "#AB1B10",   //PENDIENTE
  "2": "#E3BE00",   //EN PROCESO
  "3": "#12AC59",   //FINALIZADO
}

export const FUNDEXPIRATION_STATUS_BG_STYLES = {
  "1": "#fdeaea",   //PENDIENTE
  "2": "#FEFFD3",   //EN PROCESO
  "3": "#E7F7EE",   //FINALIZADO
}

export const TYPE_COLOCATION_FONDOS = {
  P: 'Propio',
  T: 'Tercero'
}

export const STATUS_FUNDEXPIRATION = {
  PRECONFIG: { ID: "0", TEXT: 'PRECONFIG' },
  PENDING: { ID: "1", TEXT: 'PENDIENTE' },
  PROCESS: { ID: "2", TEXT: 'EN PROCESO' },
  FINISHED: { ID: "3", TEXT: 'FINALIZADO' }
}

export const CURRENCY_FUNDS = [
  {
    label: "Soles",
    value: "1"
  },
  {
    label: "Dólares",
    value: "2"
  }
]

export const BENEFICIARY_TYPE_FUND = {
  INTERMEDIACION_SAB: { label: "Intermediación SAB", value: "1" },
  EMP_3420: { label: "3420", value: "2" }
} as const;

export const DISTRI_UTILIDADES_FONDOS = {
  1: 'Mensual',
  2: 'Bimestral',
  3: 'Trimestral',
  6: 'Semestral',
  12: 'Anual',
  24: 'Bienal',
  36: 'Trienal',
  48: 'Cuatrienal',
  60: 'Quinquenal'
}

type DecisionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  fundExpConfig: IFundExpConfigDto;
  fundDecisionId: number;
};

export const DECISION_MODALS: Record<string, ComponentType<DecisionModalProps>> = {
  "6": ManageRenovationSAF,
  "7": ModalFormRenov3420
};

export const HEADER_COLUMNS_FUNDEXPIRATION = [
  {
    id: "codFondo",
    label: "Cod. Fondo",
    width: "90px"
  },
  {
    id: "fondo",
    label: "Fondo",
    width: "220px"
  },
  {
    id: "tipoColocacion",
    label: "Colocacion",
    width: "120px"
  },
  {
    id: "distUtilidades",
    label: "Distribución de Utilidades",
    width: "130px"
  },
  {
    id: "tasa",
    label: "Tasa",
    width: "100px"
  },
  {
    id: "plazo",
    label: "Plazo",
    width: "100px"
  },
  {
    id: "fechaVencimiento",
    label: "Fecha de Vencimiento",
    width: "120px"
  },
  {
    id: "fechaDuracion",
    label: "Fecha Duración Legal",
    width: "120px"
  },
  {
    id: "vcNominal",
    label: "V.C. Nominal",
    width: "120px"
  },
  {
    id: "vcVencimiento",
    label: "V.C. Vencimiento",
    width: "140px"
  },
  {
    id: "paymentDate",
    label: "Fecha de Pago",
    width: "140px"
  },
  {
    id: "manage",
    label: "Gestionar",
    width: "110px"
  }
]

export const HEADER_COLUMNS_CONFIG_FUNDEXPIRATION = [
  {
    id: "actionEditar",
    label: "Editar",
    width: "80px"
  },
  {
    id: "proceso",
    label: "Proceso",
    width: "140px"
  },
  {
    id: "actionUpdateNomina",
    label: "Actualizar Nómina",
    width: "100px"
  },
  {
    id: "fechaInicio",
    label: "Fecha Inicio",
    width: "120px"
  },
  {
    id: "fechaFin",
    label: "Fecha Fin",
    width: "120px"
  },
  {
    id: "actionDecisiones",
    label: "Decisiones",
    width: "110px"
  },
  {
    id: "actionFormas",
    label: "Formas",
    width: "90px"
  },
  {
    id: "actionOpciones",
    label: "Opciones",
    width: "100px"
  },
  {
    id: "estado",
    label: "Estado",
    width: "220px"
  }
]

export const HEADER_COLUMNS_ACCOUNTS_FUNDEXPIRATION = [
  {
    id: "alias",
    label: "Nombre Asignado",
    width: "200px"
  },
  {
    id: "titular",
    label: "Titular Cuenta",
    width: "200px"
  },
  {
    id: "ruc",
    label: "RUC",
    width: "150px"
  },
  {
    id: "moneda",
    label: "Moneda",
    width: "120px"
  },
  {
    id: "banco",
    label: "Banco",
    width: "150px"
  },
  {
    id: "nroCuenta",
    label: "N° Cuenta Bancaria",
    width: "150px"
  },
  {
    id: "cci",
    label: "N° CCI",
    width: "150px"
  },
  {
    id: "beneficiary",
    label: "Beneficiario",
    width: "150px"
  },
  {
    id: "accountType",
    label: "Tipo de Cuenta",
    width: "150px"
  },
  {
    id: "action",
    label: "Acción",
    width: "180px"
  }
]

export const HEADER_COLUMNS_METHODS_FUNDEXPIRATION = [
  {
    id: "decision",
    label: "Decisión",
    width: "90px"
  },
  {
    id: "method",
    label: "Forma",
    width: "90px"
  },
  {
    id: "enabled",
    label: "Habilitado",
    width: "90px"
  },
  {
    id: "distribuidor",
    label: "Distribuidores",
    width: "200px"
  }
]

export const HEADER_COLUMNS_PAYMENT_OPTIONS = [
  {
    id: "optionName",
    label: "Opción",
    width: "200px"
  },
  {
    id: "enabled",
    label: "Habilitado",
    width: "180px"
  },
  {
    id: "agent",
    label: "Distribuidores",
    width: "90px"
  },
  {
    id: "account",
    label: "Cuenta Bancaria",
    width: "200px"
  },
  {
    id: "action",
    label: "Editar",
    width: "90px"
  }
]

export const HEADER_COLUMNS_DECISIONS_FUNDEXPIRATION = [
  {
    id: "decision",
    label: "Decisión",
    width: "200px"
  },
  {
    id: "detalle",
    label: "Detalle",
    width: "90px"
  }
]

export const HEADER_COLUMNS_AVAILABLE_FUNDS = [
  {
    id: "fondoDisponible",
    label: "Fondo Disponible",
    width: "240px"
  },
  {
    id: "investmentDate",
    label: "Fecha de Inversión",
    width: "90px"
  },
  {
    id: "valorCuota",
    label: "Valor Cuota",
    width: "100px"
  },
  {
    id: "distribuidores",
    label: "Nro. Distribuidores",
    width: "140px"
  },
  {
    id: "cuentaBancaria",
    label: "N° Cuenta Bancaria",
    width: "150px"
  },
  {
    id: "nroCuenta",
    label: "Banco",
    width: "180px"
  },
  {
    id: "action",
    label: "Acción",
    width: "100px"
  }
]