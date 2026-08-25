import { IOrderViewerSocketMessage, Orders } from '../interfaces/get-order-viewer.interface';
import {
	isClosedStatus,
	isCountableStatus,
	resolveFrameStatus,
} from './order-status.adapter';
import { normalizeOrderNumber } from './order-viewer-socket-frame.adapter';

/**
 * Recalculo en vivo de los tres agregados de la cabecera:
 * `montoNegociadoSoles`, `montoNegociadoDolares` y `operacionesEjecutadas`.
 *
 * El modelo es aditivo sobre la foto de BD, **sin pedirle nada mas al REST**:
 *
 *     lo que se ve = metadata del /stream + suma de los deltas de los frames posteriores
 *
 * El conjunto que cuenta son las ordenes en `Parcial` o `Ejecutada`. Los montos suman
 * `cantidad nueva x precio del frame` mientras la orden pertenezca a el, y
 * `operacionesEjecutadas` es -literal- cuantas ordenes hay dentro.
 *
 * El resto de `metadata` (`cantidadEjecutadaTotal`, `ultimaActualizacion`,
 * `totalRegistros`, `pagina`, `tamanoPagina`) no se toca: sigue siendo del backend.
 */

export type CurrencyBucket = 'soles' | 'dolares' | '';

/** Lo que hay que recordar de cada orden para poder calcular su proximo delta. */
export interface MetadataLedgerEntry {
	/** Ultima `cumulativeQuantity` conocida. Es la base de `cantidad nueva`. */
	qty: number;
	/** Ultimo precio conocido. Solo se usa al entrar al conjunto y al revertir. */
	price: number;
	bucket: CurrencyBucket;
	/** Esta dentro de `{Parcial, Ejecutada}` y por lo tanto suma 1 operacion. */
	counted: boolean;
	/** `Ejecutada`: terminal, ya no admite modificacion. Los frames posteriores no la mueven. */
	closed: boolean;
	/**
	 * Monto que esta orden tiene contado a dia de hoy, para poder restarlo entero si
	 * sale del conjunto. Al sembrar arranca en `qty x price`, que es lo que BD ya
	 * contaba por ella.
	 */
	contributed: number;
}

export interface MetadataDelta {
	montoNegociadoSoles: number;
	montoNegociadoDolares: number;
	operacionesEjecutadas: number;
}

export type MetadataLedger = Map<string, MetadataLedgerEntry>;

/**
 * El frame manda `PEN` / `USD`; el sembrado lee `order.moneda`, que viene del core con
 * otro vocabulario. Los dos entran por aqui.
 *
 * `''` = no se sabe a que card pertenece, asi que no se suma en ninguna antes que
 * sumarla en la equivocada.
 */
const SOLES_CODES = ['PEN', 'S/', 'S/.', 'N', 'SOL', 'SOLES'];
const DOLARES_CODES = ['USD', 'US$', '$', 'D', 'DOLARES', 'DÓLARES'];

export const resolveCurrencyBucket = (currency: string | undefined): CurrencyBucket => {
	const value = String(currency ?? '').trim().toUpperCase();
	if (!value) return '';

	if (SOLES_CODES.includes(value)) return 'soles';
	if (DOLARES_CODES.includes(value)) return 'dolares';

	return '';
};

const isFiniteNumber = (value: number | undefined): value is number =>
	typeof value === 'number' && Number.isFinite(value);

/** El core lista los importes como texto y puede mandar `''` cuando no tiene dato. */
const toNumber = (value: string | number | undefined): number => {
	const parsed = Number(String(value ?? '').trim());

	return Number.isFinite(parsed) ? parsed : 0;
};

const emptyDelta = (): MetadataDelta => ({
	montoNegociadoSoles: 0,
	montoNegociadoDolares: 0,
	operacionesEjecutadas: 0,
});

const isEmptyDelta = (delta: MetadataDelta): boolean =>
	delta.montoNegociadoSoles === 0 &&
	delta.montoNegociadoDolares === 0 &&
	delta.operacionesEjecutadas === 0;

const addMonto = (delta: MetadataDelta, bucket: CurrencyBucket, amount: number) => {
	if (!amount) return;

	if (bucket === 'soles') delta.montoNegociadoSoles += amount;
	else if (bucket === 'dolares') delta.montoNegociadoDolares += amount;
	// bucket '' -> nunca se supo la moneda: no hay card donde ponerlo.
};

/**
 * Reconstruye el ledger desde el snapshot que acaba de responder el REST.
 *
 * Se llama en CADA aterrizaje de una respuesta: el `metadata` que viene con ella ya
 * trae todo desde BD, asi que los deltas acumulados hasta ese momento dejan de valer y
 * la base vuelve a ser la de BD. Es lo que hace que cualquier deriva se corrija sola.
 *
 * Se guardan **todas** las filas, no solo las que cuentan: saber que una orden ya
 * estaba en `Parcial` cuando el backend la fotografio es justo lo que evita volver a
 * contarla cuando llegue su primer frame.
 */
export const buildLedgerFromContent = (content: Orders[] | undefined): MetadataLedger => {
	const ledger: MetadataLedger = new Map();

	(content ?? []).forEach((order) => {
		const orderNumber = normalizeOrderNumber(order.numeroOrden);
		if (!orderNumber) return;

		const status = order.estadoTradeDesc ?? '';
		const qty = toNumber(order.cantidadEjecutada);
		// Mismo respaldo que usa la columna Precio promedio de la grilla.
		const price = toNumber(order.precioPromedio || order.vmax11);
		const counted = isCountableStatus(status);

		ledger.set(orderNumber, {
			qty,
			price,
			bucket: resolveCurrencyBucket(order.moneda),
			counted,
			closed: isClosedStatus(status),
			contributed: counted ? qty * price : 0,
		});
	});

	return ledger;
};

/** Lo que BD ya contaba por una orden que aparece por primera vez en un frame. */
const seedFromFrame = (frame: IOrderViewerSocketMessage): MetadataLedgerEntry => {
	const status = resolveFrameStatus(frame);
	const qty = isFiniteNumber(frame.cumulativeQuantity) ? frame.cumulativeQuantity : 0;
	const price = isFiniteNumber(frame.price) ? frame.price : 0;
	const counted = isCountableStatus(status);

	return {
		qty,
		price,
		bucket: resolveCurrencyBucket(frame.currency),
		counted,
		closed: isClosedStatus(status),
		contributed: counted ? qty * price : 0,
	};
};

const reverseEntry = (entry: MetadataLedgerEntry): MetadataDelta | null => {
	if (!entry.counted) return null;

	const delta = emptyDelta();

	addMonto(delta, entry.bucket, -entry.contributed);
	delta.operacionesEjecutadas -= 1;

	return delta;
};

export interface ApplyFrameToLedgerOptions {
	/** `action = CREATE`: la orden no existia cuando el backend saco la foto. */
	isCreate: boolean;
}

/**
 * Calcula lo que este frame le suma o le resta a la cabecera, y deja el ledger listo
 * para el siguiente.
 *
 * Muta el ledger a proposito: es una estructura de datos, no estado de React. Por eso
 * **tiene que llamarse fuera del updater de `setQueriesData`**, que debe seguir siendo
 * puro.
 *
 * Devuelve `null` cuando no hay nada que mover, para no re-renderizar de gratis.
 */
export const applyFrameToLedger = (
	ledger: MetadataLedger,
	frame: IOrderViewerSocketMessage,
	{ isCreate }: ApplyFrameToLedgerOptions
): MetadataDelta | null => {
	const orderNumber = normalizeOrderNumber(frame.orderNumber);
	if (!orderNumber) return null;

	const action = String(frame.action ?? '').trim().toUpperCase();
	const stored = ledger.get(orderNumber);

	// La orden desaparece del visor: se revierte todo lo que tenia contado.
	if (action === 'DELETE') {
		ledger.delete(orderNumber);

		return stored ? reverseEntry(stored) : null;
	}

	let previous = stored;

	if (!previous) {
		// Una orden nueva no estaba en la foto de BD, asi que su base es cero y todo lo
		// que ejecute cuenta entero.
		if (isCreate) {
			previous = {
				qty: 0,
				price: 0,
				bucket: '',
				counted: false,
				closed: false,
				contributed: 0,
			};
		} else {
			// No es nueva y no la teniamos: es de otra pagina. Lo que lleve ejecutado YA
			// esta dentro del metadata de BD, asi que se siembra sin aportar nada y se
			// cuentan solo sus incrementos de aqui en adelante. Asumir base cero seria
			// contar dos veces lo mismo.
			ledger.set(orderNumber, seedFromFrame(frame));

			return null;
		}
	}

	// `Ejecutada` es terminal: su aporte quedo fijo y ningun frame posterior lo mueve.
	if (previous.closed) return null;

	// Regla NON_NULL del frame: clave ausente = sin novedad, se conserva lo anterior.
	const qty = isFiniteNumber(frame.cumulativeQuantity) ? frame.cumulativeQuantity : previous.qty;
	const price = isFiniteNumber(frame.price) ? frame.price : previous.price;
	const bucket = resolveCurrencyBucket(frame.currency) || previous.bucket;

	const status = resolveFrameStatus(frame);
	const counted = status ? isCountableStatus(status) : previous.counted;
	const closed = status ? isClosedStatus(status) : previous.closed;

	const delta = emptyDelta();
	let contributed = previous.contributed;

	if (counted && !previous.counted) {
		// Entra al conjunto: aporta de una vez todo lo que lleva ejecutado.
		contributed = qty * price;

		addMonto(delta, bucket, contributed);
		delta.operacionesEjecutadas += 1;
	} else if (counted) {
		// Sigue dentro: solo la cantidad nueva, al precio de ESTE frame. Lo ya ejecutado
		// no se revaloriza; quedo al precio que tenia cuando se negocio.
		const amount = (qty - previous.qty) * price;

		contributed += amount;
		addMonto(delta, bucket, amount);
	} else if (previous.counted) {
		// Sale del conjunto -cancelada o rechazada tras haber ejecutado-: se revierte
		// entero, con la moneda con la que habia entrado.
		addMonto(delta, previous.bucket, -previous.contributed);
		delta.operacionesEjecutadas -= 1;
		contributed = 0;
	}

	ledger.set(orderNumber, { qty, price, bucket, counted, closed, contributed });

	return isEmptyDelta(delta) ? null : delta;
};
