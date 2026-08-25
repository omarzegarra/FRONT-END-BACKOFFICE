import { SincronizacionState } from "../interface/sincronizacion.interface";

export const FILTERS_PLAN_CONTABLE_MAESTRO_DEFAULT = {
    cuenta: "",
    tipoCuenta: "",
    estadoCuenta: ""
};

export const MODAL_NUEVA_CUENTA_DEFAULT = {
    rubro: "",
    cuentaSegmento: "",
    scta: "",
    auxl: "",
    subaux: "",
    subau1: "",
    nombreCuenta: "",
    tipoCuentaNueva: ""
}

export const TIPO_CUENTA = [
    { label: 'TÍTULO', value: 'T' },
    { label: 'MOVIMIENTO', value: 'M' }
];

export const ESTADO_CUENTA = [
    { label: 'BORRADOR', value: 'B' },
    { label: 'PENDIENTE', value: 'P' },
    { label: 'APROBADA', value: 'A' },
    { label: 'BLOQUEADO', value: 'X' },
    // { label: 'OBSOLETA', value: 'O' }
];

export const POLLING_INTERVAL = 3000;

export const INITIAL_STATE: SincronizacionState = {
  step: "idle",
  progreso: null,
  resumen: null,
  pendientes: null,
  error: null,
  modalOpen: false,
  tipoDivergencia: "",
};