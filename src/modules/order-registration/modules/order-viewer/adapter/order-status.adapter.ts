import { IOrderViewerSocketMessage } from '../interfaces/get-order-viewer.interface';

/**
 * Homologacion de los estados del visor.
 *
 * Vive aparte del badge porque el estado ya no solo se pinta: la cabecera decide con
 * este mismo criterio que orden entra a los agregados. Con dos tablas separadas se
 * terminaria contando una cosa y pintando otra.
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
 * Los tres vocabularios que pueden llegar:
 *
 *   - el del core           -> 'Anulada', 'Pendiente ingresada', 'Parcialmente ejecutada'
 *   - el de FIX en espanol  -> 'En cancelacion', 'En modificacion'
 *   - el de FIX en ingles   -> 'PENDING CANCEL', 'PENDING REPLACE', 'PARTIALLY FILLED'
 *
 * Los tres se pliegan a la misma etiqueta canonica. Todo lo que no este aqui se
 * devuelve tal cual llego: antes leer un estado desconocido que disfrazarlo de otro.
 *
 * A proposito **no se mapean los codigos numericos**. El core y FIX los usan con
 * significados distintos -para el core `8` es ejecutada, para FIX es rechazada- y
 * resolverlos aqui, donde no se sabe de que sistema viene el valor, terminaria dando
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

/** Se invierte una vez al cargar el modulo: cada lookup es O(1). */
const STATUS_BY_ALIAS = new Map(
	Object.entries(STATUS_ALIASES).flatMap(([label, aliases]) =>
		aliases.map((alias) => [alias, label] as const)
	)
);

export const normalizeOrderStatus = (status: string): string =>
	STATUS_BY_ALIAS.get(normalizeKey(status)) ?? (status ?? '').trim();

/**
 * Las dos etiquetas que suman a la cabecera. `operacionesEjecutadas` es literalmente
 * cuantas ordenes estan en este conjunto, y los montos solo acumulan mientras la orden
 * pertenezca a el.
 */
const COUNTABLE_STATUSES = new Set(['Parcial', 'Ejecutada']);

export const isCountableStatus = (status: string): boolean =>
	COUNTABLE_STATUSES.has(normalizeOrderStatus(status));

/**
 * `Ejecutada` es terminal: ya no admite modificacion, asi que su aporte a la cabecera
 * queda congelado y los frames posteriores no lo mueven.
 */
export const isClosedStatus = (status: string): boolean =>
	normalizeOrderStatus(status) === 'Ejecutada';

/**
 * Estado que trae el frame. Misma regla que el resto del socket: manda FIX, y si no
 * hay FIX manda el core. Cadena vacia = el frame no trajo estado, no hay novedad.
 */
export const resolveFrameStatus = (frame: IOrderViewerSocketMessage): string =>
	String(frame.statusFixDescription ?? '').trim() ||
	String(frame.statusDescription ?? '').trim();
