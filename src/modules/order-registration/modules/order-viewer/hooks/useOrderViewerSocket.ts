import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { createOrderViewerSocket } from '../services/order-viewer.service';
import { applyOrderViewerSocketPatch } from '../adapter/apply-order-viewer-socket-patch';
import {
	isRealtimeEnabled,
	matchesActiveFilters,
	normalizeOrderNumber,
} from '../adapter/order-viewer-socket-frame.adapter';
import {
	applyFrameToLedger,
	buildLedgerFromContent,
	MetadataDelta,
	MetadataLedger,
} from '../adapter/order-viewer-metadata-delta.adapter';
import { useOrderViewerParams } from '../store/useOrderViewerParams';
import {
	IOrderViewerSocketMessage,
	IOrderViewerStreamResponse,
} from '../interfaces/get-order-viewer.interface';

const ORDER_VIEWER_LIST_KEY = ['order-viewer-list'];

/**
 * Espera antes de completar por REST las ordenes que entraron por el socket.
 *
 * Las filas ya se ven desde el primer frame; esta ventana existe solo para traer las
 * columnas que el evento no transporta (cliente, funcionario, emision, observacion...).
 * Si entran 100 ordenes de golpe son 100 filas al instante y **un** GET: una llamada
 * por orden serian 100 consultas simultaneas contra el AS400.
 */
const PENDING_COMPLETE_DEBOUNCE_MS = 15000;

/**
 * Tope del buffer de arranque. Solo se llena si el REST tarda o falla; sin tope, una
 * consulta caida haria crecer el arreglo toda la jornada.
 */
const MAX_BUFFERED_FRAMES = 500;

interface UseOrderViewerSocketOptions {
	/** El listado de la pagina actual ya respondio y esta pintado. */
	isListReady: boolean;
}

/**
 * Mantiene el visor en tiempo real parcheando el cache de React Query.
 *
 * El reparto es: **el REST pinta, el WebSocket mantiene**. La grilla cargada por REST
 * es el estado de la pantalla, y el socket la va corrigiendo con deltas. Mientras el
 * canal este sano no se hace ni una peticion mas, salvo la recarga diferida que
 * completa las ordenes nuevas.
 */
export const useOrderViewerSocket = ({ isListReady }: UseOrderViewerSocketOptions) => {
	const queryClient = useQueryClient();
	const urlParams = useOrderViewerParams((state) => state.urlParams);

	// Se sincroniza en el cuerpo y no en un efecto: el proximo frame tiene que ver los
	// filtros de ahora, no los del render anterior.
	const paramsRef = useRef(urlParams);
	paramsRef.current = urlParams;

	// Las publica el efecto del socket para que el cambio de pagina o de filtro opere
	// sobre el mismo buffer sin reabrir la conexion.
	const startBufferingRef = useRef<() => void>(() => {});
	const flushBufferRef = useRef<() => void>(() => {});

	useEffect(() => {
		/** Los frames se acumulan en vez de aplicarse: el listado aun no esta pintado. */
		let buffering = true;
		let buffer: IOrderViewerSocketMessage[] = [];

		/** Ordenes que entraron por socket y esperan sus columnas del REST. */
		const pendingOrders = new Set<string>();

		/**
		 * Estado por orden con el que se calculan los deltas de la cabecera. Se reancla a
		 * BD en cada aterrizaje del REST, que es lo que impide que la deriva se acumule.
		 */
		let ledger: MetadataLedger = new Map();

		// ULTIMO frame de cada orden que la recarga en curso podria no reflejar. Se
		// reaplican en cuanto la respuesta REST aterriza, para que la fila termine con el
		// estado mas reciente y no con el que el backend tuviera al consultar.
		//
		// `Map.set` sobreescribe por numero de orden: si de una misma orden llegan tres
		// frames antes de que vuelva el REST, se conserva el tercero.
		const pendingFrames = new Map<string, IOrderViewerSocketMessage>();

		let completeTimeout: ReturnType<typeof setTimeout> | null = null;

		/** Hay una recarga agendada o viajando: su respuesta puede venir desactualizada. */
		let reloadPending = false;

		const hasVisibleList = () =>
			queryClient
				.getQueriesData<IOrderViewerStreamResponse>({
					queryKey: ORDER_VIEWER_LIST_KEY,
					type: 'active',
				})
				.some(([, data]) => Boolean(data));

		/**
		 * Reancla el ledger al snapshot que acaba de responder el REST.
		 *
		 * Se llama en los tres puntos donde aterriza una respuesta -arranque y reconexion,
		 * recarga diferida, y cambio de pagina o filtro-, y SIEMPRE antes de reaplicar
		 * frames: el `metadata` que viene con esa respuesta ya trae todo desde BD, asi que
		 * los deltas acumulados hasta ese momento dejan de valer.
		 */
		const reseedLedger = () => {
			const data = queryClient
				.getQueriesData<IOrderViewerStreamResponse>({
					queryKey: ORDER_VIEWER_LIST_KEY,
					type: 'active',
				})
				.map(([, snapshot]) => snapshot)
				.find(Boolean);

			ledger = buildLedgerFromContent(data?.content);
		};

		/** Aplica un frame sobre el listado visible. No decide nada sobre la red. */
		const patchVisibleList = (
			message: IOrderViewerSocketMessage,
			canInsert: boolean,
			metadataDelta: MetadataDelta | null
		) => {
			let hasContent = false;
			let inserted = false;
			let removed = false;

			// Solo la consulta activa: es la que define el "listado visible". Su queryKey
			// ya contiene page, size, showAll, broker, tipo y tipoAccion.
			queryClient.setQueriesData<IOrderViewerStreamResponse>(
				{ queryKey: ORDER_VIEWER_LIST_KEY, type: 'active' },
				(snapshot) => {
					const result = applyOrderViewerSocketPatch(snapshot, message, {
						canInsert,
						metadataDelta,
					});

					hasContent = hasContent || result.hasContent;
					inserted = inserted || result.inserted;
					removed = removed || result.removed;

					return result.snapshot;
				}
			);

			return { hasContent, inserted, removed };
		};

		/**
		 * Ventana fija desde la primera pendiente, no un debounce deslizante: con ordenes
		 * entrando de forma continua, un temporizador que se reinicia en cada frame no
		 * llegaria a dispararse nunca.
		 */
		const scheduleComplete = () => {
			if (completeTimeout) return;

			// Desde ya, no desde que sale la peticion: los frames que lleguen durante la
			// espera tampoco estaran en la respuesta.
			reloadPending = true;

			completeTimeout = setTimeout(() => {
				completeTimeout = null;
				completePending();
			}, PENDING_COMPLETE_DEBOUNCE_MS);
		};

		/**
		 * Reaplica el ultimo frame de cada orden que la respuesta recien aterrizada pudo
		 * no reflejar.
		 *
		 * Sin insertar: si el REST no trajo la orden es que no pertenece a esta vista
		 * (otra pagina, otro filtro). Volver a agregarla aqui la reviviria cada 12s en un
		 * bucle.
		 */
		const replayPendingFrames = () => {
			if (pendingFrames.size === 0) return;

			const frames = [...pendingFrames.values()];
			pendingFrames.clear();

			frames.forEach((frame) => processFrame(frame, false));
		};

		/** Un solo GET para todo el lote de ordenes nuevas. */
		const completePending = () => {
			reloadPending = true;

			void queryClient
				.invalidateQueries({ queryKey: ORDER_VIEWER_LIST_KEY, type: 'active' })
				.then(() => {
					reloadPending = false;
					pendingOrders.clear();
					reseedLedger();
					replayPendingFrames();
				});
		};

		const processFrame = (message: IOrderViewerSocketMessage, allowInsert: boolean) => {
			const params = paramsRef.current;

			// El topico solo transporta acciones: con el filtro en COUPA el canal se silencia.
			if (!isRealtimeEnabled(params.tipoAccion)) return;

			// Sin listado cargado no hay donde aplicar el delta, y adelantar el ledger sin
			// poder escribirlo perderia ese aporte para siempre. El buffer y la carga
			// inicial por REST se encargan.
			if (!hasVisibleList()) return;

			const action = String(message.action ?? '').trim().toUpperCase();
			const orderNumber = normalizeOrderNumber(message.orderNumber);
			const matchesFilters = matchesActiveFilters(message, params);

			// Solo un CREATE da de alta una fila. Un UPDATE de una orden que no esta en la
			// grilla NO la agrega: o es de otra pagina, o el alta ya paso y esta fuera de
			// la vista; en ambos casos insertarla ahi duplicaria lo que ya existe.
			//
			// Ademas la vista tiene que poder recibirla: en una pagina interior se ignora,
			// porque insertar ahi descuadra el paginado que arma el backend.
			const canInsert =
				allowInsert &&
				action === 'CREATE' &&
				(params.showAll || params.page === 1) &&
				matchesFilters;

			// La cabecera cuenta toda la jornada, no solo lo que se ve: una orden de otra
			// pagina no se pinta pero si suma. Por eso aqui manda el filtro y no `canInsert`.
			//
			// El DELETE entra siempre: si la orden nunca conto no hay nada que revertir, y
			// eso lo resuelve el propio ledger.
			const metadataDelta =
				action === 'DELETE' || matchesFilters
					? applyFrameToLedger(ledger, message, { isCreate: action === 'CREATE' })
					: null;

			const { hasContent, inserted, removed } = patchVisibleList(
				message,
				canInsert,
				metadataDelta
			);

			if (!hasContent) return;

			if (inserted && orderNumber) pendingOrders.add(orderNumber);

			// La insercion pide las columnas que faltan; el DELETE, recuadrar paginado y totales.
			if (inserted || removed) scheduleComplete();

			// Se guarda siempre que la proxima respuesta REST pueda no reflejar este frame:
			//   - la orden esta pendiente de completarse -> el REST la trae como la vio el backend;
			//   - hay una recarga en curso o agendada    -> su respuesta pisaria este parche.
			if (
				action !== 'DELETE' &&
				orderNumber &&
				(pendingOrders.has(orderNumber) || reloadPending)
			) {
				pendingFrames.set(orderNumber, message);
			}
		};

		const startBuffering = () => {
			buffering = true;
		};

		/**
		 * Paso 4 de la secuencia: volcar sobre la grilla ya pintada lo que llego mientras
		 * se cargaba. Si el listado todavia no esta, se sigue acumulando.
		 */
		const flushBuffer = () => {
			if (!hasVisibleList()) return;

			buffering = false;

			// La grilla que se acaba de pintar es la nueva base de la cabecera, incluso si
			// no hay nada en el buffer: su `metadata` ya viene con todo desde BD.
			reseedLedger();

			if (buffer.length === 0) return;

			const frames = buffer;
			buffer = [];

			frames.forEach((frame) => processFrame(frame, true));
		};

		startBufferingRef.current = startBuffering;
		flushBufferRef.current = flushBuffer;

		/**
		 * Secuencia de arranque, identica en la conexion inicial y en cada reconexion:
		 *
		 *   1. socket abierto      -> bufferizar, sin aplicar
		 *   2. GET /stream         -> pintar la grilla
		 *   3. volcar el buffer    -> sobre la grilla ya pintada
		 *   4. regimen normal      -> aplicar cada frame al llegar
		 *
		 * La recarga forzada del paso 2 es lo que garantiza que el snapshot sea posterior
		 * a la suscripcion. Sin ella, todo evento ocurrido entre que el backend arma la
		 * respuesta y el socket queda suscrito se pierde para siempre -el canal no
		 * reenvia nada- y esa fila queda mal hasta un refresco manual, sin ningun error
		 * visible. Cuesta un GET por apertura de pantalla.
		 */
		const runStartupSequence = () => {
			buffering = true;
			buffer = [];
			pendingFrames.clear();
			pendingOrders.clear();
			ledger.clear();

			// La recarga que viene trae el listado entero: la que hubiera agendada para
			// completar ordenes sueltas ya no aporta nada.
			if (completeTimeout) {
				clearTimeout(completeTimeout);
				completeTimeout = null;
			}

			// Marca la ventana en la que la respuesta en vuelo puede quedar por detras de
			// los frames que se sigan aplicando: sin esto, un frame atendido mientras la
			// recarga viaja lo pisaria la respuesta y se perderia sin dejar rastro.
			reloadPending = true;

			void queryClient
				.invalidateQueries({ queryKey: ORDER_VIEWER_LIST_KEY, type: 'active' })
				.then(() => {
					reloadPending = false;
					reseedLedger();
					flushBuffer();
					replayPendingFrames();
				});
		};

		const closeSocket = createOrderViewerSocket({
			onMessage: (message) => {
				if (buffering) {
					// Se descarta el mas viejo: ante un REST caido, el estado reciente vale
					// mas que el del principio de la cola.
					if (buffer.length >= MAX_BUFFERED_FRAMES) buffer.shift();

					buffer.push(message);
					return;
				}

				processFrame(message, true);
			},
			onOpen: runStartupSequence,
		});

		return () => {
			if (completeTimeout) clearTimeout(completeTimeout);

			startBufferingRef.current = () => {};
			flushBufferRef.current = () => {};

			buffer = [];
			pendingFrames.clear();
			pendingOrders.clear();
			ledger.clear();
			closeSocket();
		};
	}, [queryClient]);

	// Cambio de pagina o de filtro: el listado se vuelve a pedir, asi que se repite la
	// secuencia sobre el socket ya abierto. Los frames de esa ventana se aplican recien
	// cuando la nueva grilla esta pintada.
	useEffect(() => {
		if (isListReady) flushBufferRef.current();
		else startBufferingRef.current();
	}, [isListReady]);
};
