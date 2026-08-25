import { Movimiento } from "../interfaces/movimiento";

export const formatMonto = (row: Movimiento) => {
  if (row.montoDebito > 0) {
    return -row.montoDebito;
  }
  if (row.montoCredito > 0) {
    return row.montoCredito;
  }
  return 0;
};