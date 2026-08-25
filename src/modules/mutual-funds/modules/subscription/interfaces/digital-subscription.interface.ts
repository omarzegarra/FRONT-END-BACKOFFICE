/**
 * Interfaces del popup "Validación de la inversión" (canal DIGITAL)
 * Panel: Fondos Mutuos V2 > Suscripciones | Tesorería
 */

/**
 * Modo de renderizado del popup según el Estado del registro de la fila:
 * - VALIDACION: POR CONFIRMAR (interactivo: ¿Cliente abonó? + Actualizar monto)
 * - CONSULTA:   CONFIRMADO / ANULADO / DEVUELTO / EN TRANSITO / LIQUIDADA (solo lectura)
 * - DEVOLUCION: POR DEVOLVER (interactivo: subir voucher + Devolver)
 * - REGISTRO:   REGISTRADO / ATENDIDO (sección única "Registro de la inversión")
 */
export type DigitalSubscriptionMode =
  | "VALIDACION"
  | "CONSULTA"
  | "DEVOLUCION"
  | "REGISTRO";

export type DigitalAbonoOption = "SI" | "NO" | "";

export type DigitalEstadoMonto = "COINCIDE" | "ACTUALIZAR" | "";

export interface DigitalValidationFormValues {
  abono: DigitalAbonoOption;
  estadoMonto: DigitalEstadoMonto;
  montoAbonado: string;
}

export type DigitalActionType = "confirmar" | "devolver" | "anular";

export interface DigitalPendingAction {
  tipo: DigitalActionType;
  run: () => Promise<void>;
}
