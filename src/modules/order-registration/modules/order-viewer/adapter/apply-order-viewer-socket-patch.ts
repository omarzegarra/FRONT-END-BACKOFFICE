import {
	IOrderViewerSocketMessage,
	IOrderViewerStreamResponse,
} from '../interfaces/get-order-viewer.interface';
import {
	buildOrderFromFrame,
	mapFrameToOrderPatch,
	normalizeOrderNumber,
} from './order-viewer-socket-frame.adapter';
import { MetadataDelta } from './order-viewer-metadata-delta.adapter';

export interface ApplyOrderViewerSocketPatchOptions {
	/**
	 * La orden desconocida puede entrar a la grilla. Lo decide el hook, que es quien
	 * conoce filtros y paginado; aqui solo se ejecuta.
	 */
	canInsert: boolean;
	/**
	 * Lo que este frame le suma o le resta a la cabecera. Lo calcula el hook -que es
	 * quien lleva el ledger- porque este updater tiene que ser puro.
	 */
	metadataDelta?: MetadataDelta | null;
}

export interface OrderViewerSocketPatchResult {
	/** Misma referencia si no hubo cambios, para no re-renderizar de gratis. */
	snapshot: IOrderViewerStreamResponse | undefined;
	/** La orden ya estaba en el listado, aunque ningun campo haya cambiado. */
	found: boolean;
	/** Se agrego una fila nueva, incompleta hasta que la recarga diferida la complete. */
	inserted: boolean;
	/** Un DELETE saco la fila del listado. */
	removed: boolean;
	/**
	 * El listado ya cargo, aunque haya venido vacio. Un listado vacio SI cuenta: es el
	 * arranque de jornada, y justo ahi es cuando la primera orden tiene que entrar.
	 */
	hasContent: boolean;
}

const EMPTY_RESULT = { found: false, inserted: false, removed: false };

/**
 * Aplica un frame del WS sobre el snapshot del visor.
 *
 * Tres caminos, ninguno de los cuales toca la red:
 *   - la orden esta       -> se parchea en sitio con el delta del frame;
 *   - la orden no esta    -> se inserta una fila incompleta, si `canInsert` lo permite;
 *   - `action = DELETE`   -> se quita la fila.
 *
 * De `metadata` se corrigen **solo los tres agregados de la cabecera**, y con el delta
 * ya calculado que entra por `metadataDelta`. Se aplica en todas las ramas, tambien
 * cuando la orden no esta en `content`: los agregados son de toda la jornada, asi que
 * una orden de otra pagina no se pinta pero si cuenta.
 *
 * El resto de `metadata` -`cantidadEjecutadaTotal`, `ultimaActualizacion`,
 * `totalRegistros`, `pagina`, `tamanoPagina`- se deja intacto: son agregados del
 * backend y recalcularlos aqui daria numeros que no cuadran con el siguiente REST.
 */
/**
 * Suma el delta sobre la cabecera. Nunca por debajo de cero: un conteo o un monto
 * negativo en pantalla es peor que perder unos centimos hasta el proximo reancle.
 */
const applyMetadataDelta = (
	snapshot: IOrderViewerStreamResponse,
	delta: MetadataDelta | null | undefined
): IOrderViewerStreamResponse => {
	if (!delta || !snapshot.metadata) return snapshot;

	const { metadata } = snapshot;

	return {
		...snapshot,
		metadata: {
			...metadata,
			montoNegociadoSoles: Math.max(0, metadata.montoNegociadoSoles + delta.montoNegociadoSoles),
			montoNegociadoDolares: Math.max(
				0,
				metadata.montoNegociadoDolares + delta.montoNegociadoDolares
			),
			operacionesEjecutadas: Math.max(
				0,
				metadata.operacionesEjecutadas + delta.operacionesEjecutadas
			),
		},
	};
};

export const applyOrderViewerSocketPatch = (
	snapshot: IOrderViewerStreamResponse | undefined,
	message: IOrderViewerSocketMessage,
	{ canInsert, metadataDelta }: ApplyOrderViewerSocketPatchOptions
): OrderViewerSocketPatchResult => {
	// Sin snapshot la consulta aun no respondio. No deberia pasar -mientras el listado
	// no este pintado los frames se acumulan en el buffer-, pero si pasa se ignora: la
	// carga inicial por REST ya va a traer el dato.
	if (!snapshot) return { snapshot, ...EMPTY_RESULT, hasContent: false };

	// La cabecera se corrige primero y sobre ella operan todas las ramas: el delta vale
	// aunque la fila no este en esta pagina. Sin delta la referencia no cambia, que es
	// lo que evita re-renderizar la tabla de gratis.
	const base = applyMetadataDelta(snapshot, metadataDelta);

	const orderNumber = normalizeOrderNumber(message.orderNumber);
	if (!orderNumber) return { snapshot: base, ...EMPTY_RESULT, hasContent: true };

	const content = base.content ?? [];
	const action = String(message.action ?? '').trim().toUpperCase();

	if (action === 'DELETE') {
		const remaining = content.filter(
			(order) => normalizeOrderNumber(order.numeroOrden) !== orderNumber
		);

		const removed = remaining.length !== content.length;

		return {
			snapshot: removed ? { ...base, content: remaining } : base,
			found: removed,
			inserted: false,
			removed,
			hasContent: true,
		};
	}

	let found = false;
	let hasChanges = false;

	const patched = content.map((order) => {
		if (normalizeOrderNumber(order.numeroOrden) !== orderNumber) return order;

		found = true;

		const patch = mapFrameToOrderPatch(order, message);
		if (!patch) return order;

		hasChanges = true;
		return { ...order, ...patch };
	});

	if (found) {
		return {
			snapshot: hasChanges ? { ...base, content: patched } : base,
			found: true,
			inserted: false,
			removed: false,
			hasContent: true,
		};
	}

	if (!canInsert) return { snapshot: base, ...EMPTY_RESULT, hasContent: true };

	// Arriba de todo: una orden que acaba de entrar tiene que verse sin scrollear. El
	// orden definitivo -el que decide el backend- llega con la recarga diferida.
	return {
		snapshot: { ...base, content: [buildOrderFromFrame(message), ...content] },
		found: false,
		inserted: true,
		removed: false,
		hasContent: true,
	};
};
