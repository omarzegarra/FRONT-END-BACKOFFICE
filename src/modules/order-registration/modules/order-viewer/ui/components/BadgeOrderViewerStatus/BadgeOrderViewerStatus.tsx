import { OrderStatusChip } from 'modules/order-registration/ui/components/OrderStatusChip';

/**
 * El color/estilo visual del chip ahora vive en OrderStatusChip (compartido con la bandeja de
 * Registrar Ordenes, ver orderStatusStyles.ts) - HU-7 (PYMS-1717 3.4/CA-06) exige que ambos
 * muestren el mismo estado (label y color). Coordinado con Bruno (2026-08-19).
 *
 * `En modificacion` y `En cancelacion` son los dos estados intermedios de FIX -pending
 * replace y pending cancel-. Quedan contemplados aqui, pero hoy **el backend no los
 * emite**: ni el visor ni el catalogo de ordenes los conocen todavia.
 */

/**
 * El core y FIX escriben el mismo estado de formas distintas -con tilde y sin ella, en
 * femenino o masculino-, asi que se compara sin tildes y en mayusculas antes de mapear.
 */
const normalizeKey = (status: string): string =>
  (status ?? '')
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/**
 * Homologacion de los tres vocabularios que pueden llegar a la celda:
 *
 *   - el del core           -> 'Anulada', 'Pendiente ingresada', 'Parcialmente ejecutada'
 *   - el de FIX en espanol  -> 'En cancelacion', 'En modificacion'
 *   - el de FIX en ingles   -> 'PENDING CANCEL', 'PENDING REPLACE', 'PARTIALLY FILLED'
 *
 * Los tres se pliegan a la misma etiqueta, que es la unica que se pinta y la que tiene
 * color asignado (via OrderStatusChip). Todo lo que no este aqui se muestra tal cual llego,
 * en gris neutro: antes leer un estado desconocido que disfrazarlo de otro.
 *
 * A proposito **no se mapean los codigos numericos**. El core y FIX los usan con
 * significados distintos -para el core `8` es ejecutada, para FIX es rechazada- y
 * resolverlos aqui, donde no se sabe de que sistema viene el valor, terminaria pintando
 * el estado contrario. Los codigos del core se traducen antes, en el adapter del visor.
 */
const STATUS_ALIASES: Record<string, string[]> = {
  'En proceso': ['PENDIENTE INGRESADA', 'PENDIENTE', 'EN PROCESO', 'PENDING NEW'],
  'Ingresada': ['INGRESADA', 'NEW', 'REPLACED', 'MODIFICADA'],
  'Parcial': [
    'PARCIAL',
    'PARCIALMENTE EJECUTADA',
    'PARCIALMENTE EJECUTADO',
    'PARTIALLY FILLED',
  ],
  'Ejecutada': ['EJECUTADA', 'EJECUTADO', 'FILLED'],
  'Cancelada': ['ANULADA', 'ANULADO', 'CANCELADA', 'CANCELADO', 'CANCELED', 'CANCELLED'],
  'Rechazada': ['RECHAZADA', 'RECHAZADO', 'REJECTED'],
  'En modificación': [
    'EN MODIFICACION',
    'PENDIENTE MODIFICACION',
    'PENDIENTE DE MODIFICACION',
    'PENDING REPLACE',
  ],
  'En cancelación': [
    'EN CANCELACION',
    'PENDIENTE CANCELACION',
    'PENDIENTE DE CANCELACION',
    'PENDING CANCEL',
  ],
};

/** Se invierte una vez al cargar el modulo: la celda solo hace un lookup por render. */
const STATUS_BY_ALIAS = new Map(
  Object.entries(STATUS_ALIASES).flatMap(([label, aliases]) =>
    aliases.map((alias) => [alias, label] as const)
  )
);

const normalizeStatus = (status: string): string =>
  STATUS_BY_ALIAS.get(normalizeKey(status)) ?? (status ?? '').trim();

export interface Props {
  tradeStatus: string;
}

export const BadgeOrderViewerStatus = ({ tradeStatus }: Props) => {
  // La fila sin estado se lee como recien ingresada, que es lo que es mientras el core
  // no responda. El respaldo se resuelve ANTES de pintar: si no, la celda salia con la
  // etiqueta 'En proceso' pintada con el gris de los estados desconocidos.
  const normalizedStatus = normalizeStatus(tradeStatus) || 'En proceso';

  return <OrderStatusChip status={normalizedStatus} />;
};
