import { BaseResponse } from "@global/global.interface";
import { getTokenFromCookie } from "@global/utils/cookies";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetOrderViewerResponse, IOrderViewerSocketMessage, IOrderViewerStreamResponse, IVisorResumenMontos } from "../interfaces/get-order-viewer.interface";
import { IBodyDownloadOrderReport } from "../interfaces/download-order-report.interface";
import { IEditOrderQuantityBody } from "../interfaces/edit-order-quantity.interface";

interface OrderViewerParams {
  page: number;
  size: number;
  broker: string;
}

export interface OrderViewerStreamParams {
  page: number;
  size: number;
  tipo: '' | 'compras' | 'ventas';
  tipoAccion: '' | 'AC' | 'COUPA';
  broker: string;
}

const parseJsonSafely = (value: string): unknown => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const extractPayload = (raw: unknown): unknown => {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    const normalized = trimmed.startsWith('data:') ? trimmed.slice(5).trim() : trimmed;
    return parseJsonSafely(normalized);
  }

  if (raw && typeof raw === 'object' && 'data' in raw) {
    return extractPayload((raw as { data: unknown }).data);
  }

  return raw;
};

const normalizeOrderViewerSnapshot = (raw: unknown): IOrderViewerStreamResponse => {
  const payload = extractPayload(raw) as Partial<IOrderViewerStreamResponse> | null;
  const totalRegistros = payload?.metadata?.totalRegistros ?? payload?.totalElements ?? 0;
  const pagina = payload?.metadata?.pagina ?? payload?.number ?? 0;
  const tamanoPagina = payload?.metadata?.tamanoPagina ?? payload?.size ?? 0;
  const totalPages = payload?.totalPages ?? (tamanoPagina > 0 ? Math.ceil(totalRegistros / tamanoPagina) : 0);

  return {
    metadata: {
      montoNegociadoSoles: payload?.metadata?.montoNegociadoSoles ?? 0,
      montoNegociadoDolares: payload?.metadata?.montoNegociadoDolares ?? 0,
      operacionesEjecutadas: payload?.metadata?.operacionesEjecutadas ?? 0,
      ultimaActualizacion: payload?.metadata?.ultimaActualizacion ?? '',
      cantidadEjecutadaTotal: payload?.metadata?.cantidadEjecutadaTotal ?? 0,
      totalRegistros,
      pagina,
      tamanoPagina,
    },
    content: Array.isArray(payload?.content) ? payload.content : [],
    pageable: payload?.pageable ?? {
      pageNumber: pagina,
      pageSize: tamanoPagina,
      sort: [],
      offset: pagina * tamanoPagina,
      paged: true,
      unpaged: false,
    },
    totalElements: payload?.totalElements ?? totalRegistros,
    totalPages,
    size: payload?.size ?? tamanoPagina,
    number: payload?.number ?? pagina,
  };
};

export const getPurchaseOrderViewer = (
  params: OrderViewerParams
): Promise<BaseResponse<IGetOrderViewerResponse>> => {
  const { page = 1, size = 5, broker = '' } = params;
  const brokerParam = broker ? `&broker=${broker}` : '';
  return httpClient(`ordenes/visor/compras?page=${page}&size=${size}${brokerParam}`, {
    method: "get",
  });
};

export const getSalesOrderViewer = (
  params: OrderViewerParams
): Promise<BaseResponse<IGetOrderViewerResponse>> => {
  const { page = 1, size = 5, broker = '' } = params;
  const brokerParam = broker ? `&broker=${broker}` : '';
  return httpClient(`ordenes/visor/ventas?page=${page}&size=${size}${brokerParam}`, {
    method: "get",
  });
};

export const buildOrderViewerStreamUrl = ({
  page,
  size,
  tipo,
  tipoAccion,
  broker,
}: OrderViewerStreamParams) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? '';
  const searchParams = new URLSearchParams({
    page: String(Math.max(page, 0)),
    size: String(size),
    tipo,
    tipoAccion,
    broker,
  });

  return `${baseUrl}/ordenes/visor/compras-ventas/stream?${searchParams.toString()}`;
};

export const getOrderViewerSnapshot = (
  params: OrderViewerStreamParams
): Promise<IOrderViewerStreamResponse> => {
  const requestParams = {
    page: Math.max(params.page, 0),
    size: params.size,
    tipo: params.tipo,
    tipoAccion: params.tipoAccion,
    broker: params.broker,
    _ts: Date.now(),
  };

  return httpClient<unknown>(`ordenes/visor/compras-ventas/stream`, {
    method: 'get',
    params: requestParams,
    config: {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
        Expires: '0',
      },
    },
  }).then(normalizeOrderViewerSnapshot);
};

// El endpoint del visor vive bajo /ordenes/**, que es el prefijo que el gateway
// enruta hacia este servicio. NO es el broker STOMP compartido de /ws: ese
// responde 503 y no tiene nada detras. Aqui el servidor empuja JSON plano sobre
// un WebSocket nativo, sin STOMP ni SockJS de por medio.
const ORDER_VIEWER_SOCKET_PATH = '/ordenes/visor/ws';

/** Subprotocolo que transporta el JWT: la API WebSocket del navegador no admite cabeceras. */
const BEARER_SUBPROTOCOL = 'bearer';

const RECONNECT_DELAY_MS = 3000;

/** Tope del backoff: ante un rechazo sostenido, evita reintentar cada 3s indefinidamente. */
const MAX_RECONNECT_DELAY_MS = 30000;

interface OrderViewerSocketHandlers {
  onMessage: (message: IOrderViewerSocketMessage) => void;
  /**
   * Se dispara en CADA apertura, la primera incluida. El canal es un multicast sin
   * replay: quien se suscribe tarde no recibe nada de lo ocurrido antes. Por eso el
   * consumidor tiene que rehacer la secuencia completa -bufferizar, recargar el REST y
   * recien ahi aplicar- tambien en la conexion inicial, y no solo al reconectar.
   */
  onOpen?: () => void;
}

export const buildOrderViewerSocketUrl = (): string => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? '';

  // https -> wss, http -> ws (los navegadores bloquean ws:// desde una pagina segura).
  return `${apiUrl.replace(/^http/, 'ws')}${ORDER_VIEWER_SOCKET_PATH}`;
};

/**
 * Abre la conexion del visor una sola vez y la deja viva mientras la vista este
 * montada: mientras el socket este sano no se hace ni una peticion mas, los datos
 * llegan empujados por el servidor.
 *
 * Solo se reconecta si el socket se cae, y con backoff creciente (3s -> 30s) para
 * que un rechazo sostenido no degenere en reintentos cada 3s, que en la pestana
 * Network se ven -y pesan- como un polling.
 *
 * Devuelve la funcion de cierre manual.
 */
export const createOrderViewerSocket = ({ onMessage, onOpen }: OrderViewerSocketHandlers) => {
  const url = buildOrderViewerSocketUrl();

  let socket: WebSocket | null = null;
  let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;
  let closedManually = false;
  let hasConnected = false;
  /** Hay un intento en vuelo. Cubre la ventana asincrona de leer el token. */
  let connecting = false;
  let reconnectDelay = RECONNECT_DELAY_MS;

  /**
   * Suelta los handlers ANTES de cerrar. Sin esto, un socket ya reemplazado sigue
   * disparando su `onclose` mas tarde y programando reconexiones por su cuenta:
   * cada ciclo termina abriendo mas conexiones que el anterior.
   */
  const discardSocket = () => {
    if (!socket) return;

    socket.onopen = null;
    socket.onmessage = null;
    socket.onclose = null;
    socket.onerror = null;

    try {
      socket.close();
    } catch {
      // Cerrar un socket que nunca llego a abrir puede lanzar: no aporta nada.
    }

    socket = null;
  };

  const scheduleReconnect = () => {
    // Una sola reconexion pendiente a la vez. Sin esta guarda, dos cierres seguidos
    // dejan dos timers vivos (el segundo pisa la referencia del primero, que ya no
    // se puede cancelar) y a partir de ahi las conexiones se multiplican.
    if (closedManually || reconnectTimeout || connecting) return;

    reconnectTimeout = setTimeout(() => {
      reconnectTimeout = null;
      void connect();
    }, reconnectDelay);

    reconnectDelay = Math.min(reconnectDelay * 2, MAX_RECONNECT_DELAY_MS);
  };

  const connect = async () => {
    if (closedManually || connecting) return;

    // Ya hay una conexion viva o en curso: no se abre una segunda.
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
      return;
    }

    connecting = true;

    try {
      // Se relee en cada intento: el visor queda abierto toda la jornada y tras una
      // reconexion el token pudo haberse renovado.
      const token = await getTokenFromCookie();

      if (closedManually) return;

      if (!token) {
        scheduleReconnect();
        return;
      }

      discardSocket();

      const current = new WebSocket(url, [BEARER_SUBPROTOCOL, token]);
      socket = current;

      current.onopen = () => {
        // Conexion sana: el backoff vuelve a 3s por si mas adelante hay una caida.
        reconnectDelay = RECONNECT_DELAY_MS;

        hasConnected = true;
        onOpen?.();
      };

      current.onmessage = (event) => {
        let message: IOrderViewerSocketMessage;

        try {
          message = JSON.parse(event.data) as IOrderViewerSocketMessage;
        } catch {
          // Frame no interpretable: se ignora sin romper el render.
          return;
        }

        if (message?.orderNumber === undefined || message?.orderNumber === null) return;

        // Deliberadamente FUERA del try del parseo. Cuando ambas cosas compartian el
        // mismo catch, cualquier fallo del handler -no solo un JSON invalido- se
        // tragaba en silencio: el frame llegaba, no pasaba nada, y no quedaba ni una
        // traza de por que. Si el handler revienta, tiene que verse en consola.
        onMessage(message);
      };

      current.onclose = (event) => {
        // Cierre de un socket ya sustituido: no le corresponde reconectar.
        if (socket !== current) return;

        socket = null;

        if (closedManually) return;

        // Unica traza que queda: sin esto, una caida del visor en tiempo real seria
        // invisible. `llegoAConectarAlgunaVez: false` = el handshake nunca paso
        // (401 token/subprotocolo, 403 Origin, 400/426 sin upgrade, 503 sin ruta).
        console.error('[OrderViewer][ws] sin conexion', {
          code: event.code,
          reason: event.reason || '(vacio)',
          llegoAConectarAlgunaVez: hasConnected,
          reintentoEnMs: reconnectDelay,
        });

        scheduleReconnect();
      };
    } finally {
      connecting = false;
    }
  };

  void connect();

  return () => {
    closedManually = true;

    if (reconnectTimeout) {
      clearTimeout(reconnectTimeout);
      reconnectTimeout = null;
    }

    discardSocket();
  };
};

export const getVisorResumen = (
  brokerNombre: string,
  tipoInstrumento?: string
): Promise<BaseResponse<IVisorResumenMontos>> => {
  return httpClient('ordenes/visor-agente/resumen', {
    method: 'get',
    params: {
      brokerNombre,
      ...(tipoInstrumento ? { tipoInstrumento } : {}),
    },
  });
};

export const downloadOrderReport = (
  body: IBodyDownloadOrderReport
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient(`ordenes/visor/exportar-excel-visor`, {
    method: "post",
    body,
    expectedType: "Blob",
  });
};

export const editQuantityOrder = (
  body: IEditOrderQuantityBody
): Promise<BaseResponse> => {
  return httpClient("ordenes/visor/editar-cantidad-ejecutada", {
    method: "post",
		body
  });
};
