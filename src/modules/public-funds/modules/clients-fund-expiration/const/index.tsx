import { IDecisionPanelConfig, IFilterColumnFundExp, IValidAmountErrors } from "../interfaces/client-fundexp.interface"
import { PROFILES_FUNDEXPIRATION, ProfileExpirationFund } from "./profile.const"
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox"
import { OperationRenov3420Card } from "../ui/ManageClientDetail/PanelsByDecisionForm/Renovation3420Panel/OperationsInvestment/OperationRenov3420Card"
import { Renovation3420Panel } from "../ui/ManageClientDetail/PanelsByDecisionForm/Renovation3420Panel/Renovation3420Panel"
import { OperationRenovSafCard } from "../ui/ManageClientDetail/PanelsByDecisionForm/RenovationSAFPanel/OperationsInvestment/OperationRenovSafCard"
import { RenovationSafPanel } from "../ui/ManageClientDetail/PanelsByDecisionForm/RenovationSAFPanel/RenovationSafPanel"
import { OperationWithdrawalCard } from "../ui/ManageClientDetail/PanelsByDecisionForm/WithdrawalPanel/OperationsInvestment/OperationWithdrawalCard"
import { WithdrawalPanel } from "../ui/ManageClientDetail/PanelsByDecisionForm/WithdrawalPanel/WithdrawalPanel"
import { OperationExpansionInvCard } from "../ui/ManageClientDetail/PanelsByDecisionForm/ExpansionInvPanel/OperationsInvestment/OperationExpansionInvCard"
import { ExpansionInvPanel } from "../ui/ManageClientDetail/PanelsByDecisionForm/ExpansionInvPanel/ExpansionInvPanel"
import { OperationIncreaseExpansionCard } from "../ui/ManageClientDetail/PanelsByDecisionForm/IncreaseExpansionPanel/OperationsInvestment/OperationIncreaseExpansionCard"
import { IncreaseExpansionPanel } from "../ui/ManageClientDetail/PanelsByDecisionForm/IncreaseExpansionPanel/IncreaseExpansionPanel"
import { OperationPendingCapitalCard } from "../ui/ManageClientDetail/PanelsByDecisionForm/PendingCapitalPanel/OperationsInvestment/OperationPendingCapitalCard"
import { PendingCapitalPanel } from "../ui/ManageClientDetail/PanelsByDecisionForm/PendingCapitalPanel/PendingCapitalPanel"

export const INITIAL_FILTERS = {
  invFund: "",
    distAgent: "",
    functionary: "",
    client: "",
    status: "",
    expirationDate: ""
}

export const STATES_CLIENT_DECISION = {
  PENDING: { ID: '1', TEXT: 'PENDIENTE' },
  TO_CONFIRM: { ID: '2', TEXT: 'POR CONFIRMAR' },
  CONFIRMED: { ID: '3', TEXT: 'CONFIRMADO' },
  ATTENDED: { ID: '4', TEXT: 'ATENDIDO' },
}

export const CLIENT_EXPIRATION_TEXT_STYLES = {
  "1": "#AB1B10",   //PENDIENTE
  "2": "#E3BE00",   //POR CONFIRMAR
  "3": "#1D4ED8",   //CONFIRMADO
  "4": "#12AC59",   //ATENDIDO
}

export const CLIENT_EXPIRATION_BG_STYLES = {
  "1": "#fdeaea",   //PENDIENTE
  "2": "#FEFFD3",   //POR CONFIRMAR
  "3": "#DBEAFE",   //CONFIRMADO
  "4": "#E7F7EE",   //ATENDIDO
}

export const STATES_DOCUMENT_FUNDEXPIRATION = {
  PENDING: { ID: '1', TEXT: 'Pendiente' },
  ATTACHED: { ID: '2', TEXT: 'Adjuntado' },
  OBSERVED: { ID: '3', TEXT: 'Observado' },
  REVIEWED: { ID: '4', TEXT: 'Revisado' },
  NOT_REQUIRED: { ID: '0', TEXT: 'No requiere' },
}

export const DOCUMENT_STATUS_STYLES = {
  "1": "#f0c403",   //Pendiente
  "2": "#1164E7",   //Adjuntado
  "3": "#E2711D",   //Observado
  "4": "#12AC59",   //Revisado
  "0": "#777EA0",   //No requiere
}

export const DOCUMENT_STATUS_BG_STYLES = {
  "1": "#FEF6D8",   //Pendiente
  "2": "#DBEAFE",   //Adjuntado
  "3": "#FDECDC",   //Observado
  "4": "#E7F7EE",   //Revisado
  "0": "#F3F4F6",   //No requiere
}

export const STATES_DOCUMENT_INDV = {
  PENDING: { ID: '1', TEXT: 'Pendiente' },
  ATTACHED: { ID: '2', TEXT: 'Adjuntado' },
  OBSERVED: { ID: '3', TEXT: 'Observado' },
  REVIEWED: { ID: '4', TEXT: 'Revisado' },
}

export const DOC_STATUS_INDV_STYLES = {
  "1": "#f0c403",   //Pendiente
  "2": "#1164E7",   //Adjuntado
  "3": "#E2711D",   //Observado
  "4": "#12AC59",   //Revisado
}

export const DOC_STATUS_INDV_BG_STYLES = {
  "1": "#FEF6D8",   //Pendiente
  "2": "#DBEAFE",   //Adjuntado
  "3": "#FDECDC",   //Observado
  "4": "#E7F7EE",   //Revisado
}

export enum FUNDEXPIRATIONS_KIND_FILTERS {
  INVESTMENT_FUND = "INVESTMENT_FUND",
  DISTRIBUTOR = "DISTRIBUTOR",
  COMMERCIAL_OFFICER = "COMMERCIAL_OFFICER",
  PARTICIPANT = "PARTICIPANT"
}

export const CLIENT_FUNDEXP_INITIAL_FILTERS = {
  kind: '',
  idDistributor: '',
  idOfficer: ''
}

export const STATES_MANAGE_FUNDEXPIRATION = {
  PENDING: { ID: '1', TEXT: 'PENDIENTE' },
  TO_BE_CONFIRMED: { ID: '2', TEXT: 'POR CONFIRMAR' },
  CONFIRMED: { ID: '3', TEXT: 'CONFIRMADO' },
  ATTENDED: { ID: '4', TEXT: 'ATENDIDO' }
}

export const CURRENCY_SYMBOL = {
  1: 'S/',
  2: '$'
}

export const HEADER_COLUMNS_CLIENT_FUNDEXP = [
  {
    id: "selectToMigrate",
    label: "",
    width: "60px",
    content: ({
      toggleSelectAllRows,
      checkedValue,
      data,
    }: IFilterColumnFundExp) => (
      <CustomCheckbox
        onChange={() => toggleSelectAllRows(data)}
        checked={checkedValue}
      />
    )
  },
  {
    id: "manageId",
    label: "ID Gestión",
    width: "100px"
  },
  {
    id: "funcionario",
    label: "Funcionario Comercial",
    width: "280px"
  },
  {
    id: "codigoSaf",
    label: "Código SAF",
    width: "90px"
  },
  {
    id: "codigoSab",
    label: "Código SAB",
    width: "100px"
  },
  {
    id: "distribuidores",
    label: "Partícipe",
    width: "280px"
  },
  {
    id: "fondoInversion",
    label: "Fondo de Inversión",
    width: "200px"
  },
  {
    id: "fechaVencimiento",
    label: "Fecha de Vencimiento",
    width: "140px"
  },
  {
    id: "moneda",
    label: "Moneda",
    width: "110px"
  },
  {
    id: "capital",
    label: "Capital",
    width: "150px"
  },
  {
    id: "interesNeto",
    label: "Interes Neto",
    width: "150px"
  },
  {
    id: "montoNeto",
    label: "Monto Neto",
    width: "150px"
  },
  {
    id: "estado",
    label: "Estado",
    width: "190px"
  },
  {
    id: "prceso",
    label: "Proceso",
    width: "140px"
  },
  {
    id: "actionPreConfirmar",
    label: "Pre Confirmar",
    width: "180px"
  },
  {
    id: "decision",
    label: "Decisión",
    width: "200px"
  },
  {
    id: "forma",
    label: "Forma",
    width: "200px"
  },
  {
    id: "contrato",
    label: "Contrato",
    width: "180px"
  },
  {
    id: "cartaTraslado",
    label: "Carta de Traslado",
    width: "180px"
  },
  {
    id: "actionGestionar",
    label: "Acción",
    width: "160px"
  }
]

export const getHeaderColumnsClientFundExp = (profile: ProfileExpirationFund) => {
  if (profile === PROFILES_FUNDEXPIRATION.LEGAL || profile === PROFILES_FUNDEXPIRATION.COMMERCIAL) {
    return HEADER_COLUMNS_CLIENT_FUNDEXP.filter((col) => col.id !== "selectToMigrate")
  }
  return HEADER_COLUMNS_CLIENT_FUNDEXP
}

export const HEADER_COLUMNS_CONTRACT_DETAIL = [
  {
    id: "contrato",
    label: "Contrato",
    width: "100px"
  },
  {
    id: "fondo",
    label: "Fondo",
    width: "180px"
  },
  {
    id: "fecha",
    label: "Fecha",
    width: "100px"
  },
  {
    id: "plantilla",
    label: "Plantilla",
    width: "70px"
  },
  {
    id: "estado",
    label: "Estado",
    width: "130px"
  },
  {
    id: "observacion",
    label: "Observación",
    width: "100px"
  },
  {
    id: "accion",
    label: "Acción",
    width: "120px"
  }
]

export const FORMS_COMPONENTS: Record<number, IDecisionPanelConfig> = {
  
  10: { // AMPLIACION - PARCIAL
    mainComponent: ExpansionInvPanel,
    mainDescription: "Ampliar la inversión en el mismo fondo",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationExpansionInvCard,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Capital",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationExpansionInvCard,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showRenovationSafType: false,
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  },
  11: { // AMPLIACION - OTRO
    mainComponent: ExpansionInvPanel,
    mainDescription: "Ampliar la inversión en el mismo fondo",
    showAddAmount: true,
    detailComponents: [
      {
        detailComponent: OperationExpansionInvCard,
        componentRules: {
          title1: "IMPORTE 1 - AMPLIACIÓN",
          amountType: "amount",//no se utiliza
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationExpansionInvCard,
        componentRules: {
          title1: "IMPORTE 2 - OTRO",
          amountType: "netInterest",//no se utiliza
          isWithdrawalOperation: true,
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: true,
          showDeleteCardButton: false
        }
      }
    ]
  },
  12: { // AMPLIACIÓN + INCREMENTO - INCREMENTO
    mainComponent: IncreaseExpansionPanel,
    mainDescription: "Ampliar e incrementar la inversión en el mismo fondo",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationIncreaseExpansionCard,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showCapitalLabel: true,
          title2: "IMPORTE INCREMENTO - AMPLIACIÓN",
          showRenovationSafType: false,
          titleAmountLabel: "Capital",
          showAmountInput: true,
          showVoucherManagement: true,
          showGenerateScheduleButton: true,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationIncreaseExpansionCard,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showAmountInput: false,
          showVoucherManagement: false,
          showGenerateScheduleButton: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  },
  
  13: { // RENOVACION_SAF - TOTAL
    mainComponent: RenovationSafPanel,
    mainDescription: "Renovar la inversión en un fondo de inversión",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 1 - MONTO NETO",
          amountType: "netAmount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Monto Neto",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]

  },
  14: { // RENOVACION_SAF - PARCIAL
    mainComponent: RenovationSafPanel,
    mainDescription: "Renovar la inversión en un fondo de inversión",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Capital",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false        
      }
      },
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showRenovationSafType: false,
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  },
  15: { // RENOVACION_SAF - OTRO
    mainComponent: RenovationSafPanel,
    mainDescription: "Renovar la inversión en un fondo de inversión",
    showAddAmount: true,
    detailComponents: [
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 1 - RENOVACIÓN SAF",
          amountType: "amount",//no se utiliza
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 2 - OTRO",
          amountType: "netInterest",//no se utiliza
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: true,
          showDeleteCardButton: false
        }
      }
    ]
  },
  16: { // RENOVACION_SAF - INCREMENTO
    mainComponent: RenovationSafPanel,
    mainDescription: "Renovar e incrementar la inversión en un fondo de inversión",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showCapitalLabel: true,
          title2: "IMPORTE INCREMENTO - RENOVACIÓN SAF",
          showRenovationSafType: false,
          titleAmountLabel: "Capital",
          showAmountInput: true,
          showVoucherManagement: true,
          showGenerateScheduleButton: true,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationRenovSafCard,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showAmountInput: false,
          showVoucherManagement: false,
          showGenerateScheduleButton: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  },
  17: { // RENOVACION_3420 - TOTAL
    mainComponent: Renovation3420Panel,
    mainDescription: "Renovar la inversión en un activo de 3420",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationRenov3420Card,
        componentRules: {
          title1: "IMPORTE 1 - MONTO NETO",
          amountType: "netAmount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Monto Neto",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]

  },
  18: { // RENOVACION_3420 - PARCIAL
    mainComponent: Renovation3420Panel,
    mainDescription: "Renovar la inversión en un activo de 3420",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationRenov3420Card,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Capital",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false        
      }
      },
      {
        detailComponent: OperationRenov3420Card,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showRenovationSafType: false,
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  },
  19: { // RENOVACION_3420 - OTRO
    mainComponent: Renovation3420Panel,
    mainDescription: "Renovar la inversión en un activo de 3420",
    showAddAmount: true,
    detailComponents: [
      {
        detailComponent: OperationRenov3420Card,
        componentRules: {
          title1: "IMPORTE 1 - OTRO",
          amountType: "amount",//no se utiliza
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationRenov3420Card,
        componentRules: {
          title1: "IMPORTE 2 - OTRO",
          amountType: "netInterest",//no se utiliza
          isWithdrawalOperation: true,
          showRenovationSafType: true,
          showCapitalLabel: false,
          showAmountInput: true,
          showVoucherManagement: false,
          showAllOperationTypes: true,
          showDeleteCardButton: false
        }
      }
    ]
  },
  20: { // RETIRO - TOTAL
    mainComponent: WithdrawalPanel,
    mainDescription: "Retirar la inversión a cuenta bancaria del cliente",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationWithdrawalCard,
        componentRules: {
          title1: "IMPORTE 1 - MONTO NETO",
          amountType: "netAmount",
          showCapitalLabel: true,
          titleAmountLabel: "Monto Neto",
          showAmountInput: false,
          showVoucherManagement: false        
        }
      }
    ]

  },  
  21: { // CAPITAL_PENDIENTE - PARCIAL
    mainComponent: PendingCapitalPanel,
    mainDescription: "Realizar una renovacion automática en el mismo fondo",
    showAddAmount: false,
    detailComponents: [
      {
        detailComponent: OperationPendingCapitalCard,
        componentRules: {
          title1: "IMPORTE 1 - CAPITAL",
          amountType: "amount",
          showRenovationSafType: true,
          showCapitalLabel: true,
          titleAmountLabel: "Capital",
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      },
      {
        detailComponent: OperationPendingCapitalCard,
        componentRules: {
          title1: "IMPORTE 2 - INTERESES NETOS",
          amountType: "netInterest",
          isWithdrawalOperation: true,
          showCapitalLabel: true,
          titleAmountLabel: "Intereses Netos",
          showRenovationSafType: false,
          showAmountInput: false,
          showVoucherManagement: false,
          showAllOperationTypes: false,
          showDeleteCardButton: false
        }
      }
    ]
  }
}

export const FORM_IDS = {
  // AMPLIACION
  AMP_PARCIAL: 10,
  AMP_OTRO: 11,
  // AMPLIACION + INCREMENTO
  AMP_INCREMENTO: 12,
  // RENOVACION SAF
  RNV_SAF_TOTAL: 13,
  RNV_SAF_PARCIAL: 14,
  RNV_SAF_OTRO: 15,
  RNV_SAF_INCREMENTO: 16,
  // RENOVACION 3420
  RNV_3420_TOTAL: 17,
  RNV_3420_PARCIAL: 18,
  RNV_3420_OTRO: 19,
  // RETIRO
  RETIRO_TOTAL: 20,
  // CAPITAL PENDIENTE
  CAPITAL_PEND_PARCIAL: 21
};

export enum OPTIONS_FUNDEXP {
  ACCOUNT_SAF = 22,
  INTERM_SAB = 23,
  OTHER_ACCOUNT_OWN = 24,
  OTH_ACCOUNT_THIRDPARTY = 25
}

export const RENOVATION_SAF_TYPES = {
  BURSATIL: { ID: "1", TEXT: "Renovación Bursátil" },
  EXTRABURSATIL: { ID: "2", TEXT: "Renovación Extrabursátil" },
  RETIRO: { ID: "3", TEXT: "Retiro" }
}

export const RENOVATION_SAF_OPTIONS = [
  {
    label: RENOVATION_SAF_TYPES.EXTRABURSATIL.TEXT,
    value: RENOVATION_SAF_TYPES.EXTRABURSATIL.ID
  },
  {
    label: RENOVATION_SAF_TYPES.BURSATIL.TEXT,
    value: RENOVATION_SAF_TYPES.BURSATIL.ID
  }
]

export const ALL_RENOVATION_SAF_OPTIONS = [
  {
    label: RENOVATION_SAF_TYPES.EXTRABURSATIL.TEXT,
    value: RENOVATION_SAF_TYPES.EXTRABURSATIL.ID,
    disabled: false
  },
  {
    label: RENOVATION_SAF_TYPES.BURSATIL.TEXT,
    value: RENOVATION_SAF_TYPES.BURSATIL.ID,
    disabled: false
  },
  {
    label: RENOVATION_SAF_TYPES.RETIRO.TEXT,
    value: RENOVATION_SAF_TYPES.RETIRO.ID,
    disabled: false
  }
]

export const HEADER_COLUMNS_VOUCHERS = [
    { id: 'numero', label: 'N°', width: 150 },
    { id: 'cuenta', label: 'Cuenta', width: 200 },
    { id: 'banco', label: 'Banco', width: 200 },
    { id: 'formaDeposito', label: 'Forma de depósito', width: 150 },
    { id: 'importe', label: 'Importe', width: 150 },
    { id: 'moneda', label: 'Moneda', width: 100 },
    { id: 'accion', label: 'Acción', width: 150 },
]

export const INITIAL_VALIDATION_AMOUNTS = [
    { errorType: "v1_net_amount", isValidAmount: true, errorMesage: "El monto no puede ser mayor al monto neto." },
    { errorType: "v2_minimun_quote", isValidAmount: true, errorMesage: "El monto debe ser mayor a " },//30 cuotas equivalente a S/30000.00
    { errorType: "v3_available_quote", isValidAmount: true, errorMesage: "La cantidad de cuotas a comprar supera las cuotas disponibles." },
    { errorType: "v4_deposits_amount", isValidAmount: true, errorMesage: "El total de montos en deposito debe ser igual al monto registrado." }
] as IValidAmountErrors[]

export { PROFILES_FUNDEXPIRATION, type ProfileExpirationFund } from "./profile.const"

export const CONTRACT_TYPE = {
  CTS: {ID: "1", TEXT: 'CTS'},//TRANSFERENCIA SALIDA
  CTI: {ID: "2", TEXT: 'CTI'}//TRANSFERENCIA INGRESO
}
