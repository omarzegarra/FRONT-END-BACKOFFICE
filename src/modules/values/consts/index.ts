export const STATUS_DATA_TABLE = [
  {
    value: 2,
    label: "Denegado",
    backgroundColor: "#FFC8D2",
    color: "#DE1135",
  },
  {
    value: 1,
    label: "En proceso",
    backgroundColor: "#FCEABE",
    color: "#D69F1A",
  },
  {
    value: 3,
    label: "Aprobado",
    backgroundColor: "#D1FFB9",
    color: "#74C947",
  },
];

export const FILTERS_CUSTODY = [
  "codEmpresa",
  "codCliente",
  "fechaInicio",
  "fechaFin",
  "codObligado",
  "isin",
  "numCarta",
  "numValor",
  "seriFactura",
  "reprogramacion",
  "fechaVencimiento",
];

export const INITIAL_VALUES_URL_PARAMS = {
  page: 1,
  size: 5,
};

export const INITIAL_VALUES_BODY_REQUEST = {
  codEmpresa: null,
  codCliente: null,
  fechaInicio: null,
  fechaFin: null,
  codObligado: null,
  isin: null,
  numCarta: null,
  numValor: null,
  seriFactura: null,
  fechaVencimiento: null,
  reprogramacion: null,
  fechaEmision: null,
  nemonicoVa: null,
};

export const DEFAULT_VALUE_FORM_NEWVALUES = {
  number: "",
  type: "",
  currencyType: "",
  investment: "",
  amount: "",
  aplication: "",
  documentNumber: "",
  required: "",
  dateStart: "",
  dateEnd: "",
};