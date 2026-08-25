import { useEffect, useRef, useState, useCallback } from 'react';
import { getCookie } from 'cookies-next';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { BaseResponse } from '@global/global.interface';
import { IOrderApprovalFormat } from 'modules/order-registration/interface/approval.interface';
import { IOrdenBandejaSseEvent } from '../interfaces/register-orders.interface';

export type SseStatus = 'idle' | 'active' | 'error';

const RETRY_DELAY_MS = 3000;
const AUTH_RETRY_DELAY_MS = 60000;
const ORDERS_QUERY_KEY = ['getListOrdersTotal'];
// Varias señales pueden llegar casi juntas (ej. Kafka + emisión directa de un mismo cambio, o dos
// acciones seguidas) — se agrupan en un solo refetch en vez de una llamada a /buscar por cada una.
const REFRESH_DEBOUNCE_MS = 400;

// El JwtAuthenticationFilter del backend solo lee el token del header Authorization (ver
// JwtAuthenticationFilter.java) — el EventSource nativo del navegador no permite mandar headers
// custom, así que el stream se lee a mano con fetch + ReadableStream en vez de la API EventSource.
const buildSseUrl = () => {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? '';
  return `${base}/ordenes/ordenes/stream`;
};

export const useOrderSSE = () => {
  const [status, setStatus] = useState<SseStatus>('idle');
  const abortControllerRef = useRef<AbortController | null>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);
  const queryClient = useQueryClient();

  // Sin dato rico (evento viejo, o un CREATE cuya fila todavía no existe en ningún cache): la
  // única acción posible es recargar el listado con los filtros actuales
  // (POST /ordenes/ordenes/buscar), como indica el propio doc de OrdenesSseController.
  const scheduleRefresh = useCallback(() => {
    if (refreshTimerRef.current) return;
    refreshTimerRef.current = setTimeout(() => {
      refreshTimerRef.current = null;
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
    }, REFRESH_DEBOUNCE_MS);
  }, [queryClient]);

  // Parchea la fila de `orderNumber` en TODAS las variantes cacheadas de la bandeja (distintos
  // filtros/páginas que el usuario haya visitado), sin llamar a /buscar. `estadoLabel` llega ya
  // resuelto a texto desde el backend a propósito — nunca traducir `status`/`statusFix` (códigos
  // crudos) acá, ese mapeo ya se evitó duplicar una vez (ver CLAUDE.md raíz).
  //
  // Devuelve `false` si ninguna variante cacheada tenía esa fila (ej. la orden está fuera del
  // filtro/página actual, o es un CREATE todavía no reflejado) — en ese caso el caller debe
  // caer a scheduleRefresh() en vez de asumir que no hacía falta nada.
  const patchOrderRow = useCallback(
    (event: IOrdenBandejaSseEvent): boolean => {
      if (!event.orderNumber) return false;
      const orderNumber = String(event.orderNumber);
      let patchedAny = false;

      queryClient
        .getQueryCache()
        .findAll({ queryKey: ORDERS_QUERY_KEY })
        .forEach((query) => {
          queryClient.setQueryData(
            query.queryKey,
            (old?: { dataTable: IOrderApprovalFormat[] }) => {
              if (!old?.dataTable) return old;
              let rowFound = false;
              const dataTable = old.dataTable.map((row) => {
                if (row.orderNumber !== orderNumber) return row;
                rowFound = true;
                return {
                  ...row,
                  unitPrice: event.price != null ? String(event.price) : row.unitPrice,
                  status: event.estadoLabel ?? row.status,
                  orderStatus: event.estadoLabel ?? row.orderStatus,
                };
              });
              if (!rowFound) return old;
              patchedAny = true;
              return { ...old, dataTable };
            },
          );
        });

      return patchedAny;
    },
    [queryClient],
  );

  const handleEventBlock = useCallback(
    (eventName: string, rawData: string) => {
      if (eventName !== 'bandeja_refresh' || !rawData) return;
      try {
        const parsed = JSON.parse(rawData) as BaseResponse<IOrdenBandejaSseEvent>;
        const event = parsed?.data;
        if (!event) return;
        // rejectMessage (motivo real de FIX, tag 58) llega resuelto desde el backend — ver
        // OrdenBandejaSseEvent/BandejaRefreshPublisher. Puede venir vacío en eventos viejos o si
        // el mercado no mandó texto; ahí se mantiene el aviso genérico de siempre.
        if (event.action === 'REJECTED') {
          const label = event.orderNumber ? ` Nº ${event.orderNumber}` : '';
          const detail = event.rejectMessage?.trim();
          toast.error(
            detail
              ? `La orden${label} fue rechazada por el mercado: ${detail}`
              : `La orden${label} fue rechazada por el mercado.`,
          );
        }
        if (event.refresh) {
          const hasRichData = event.price != null || event.estadoLabel != null;
          const patched = hasRichData && patchOrderRow(event);
          if (!patched) {
            scheduleRefresh();
          }
        }
      } catch {
        // evento malformado, se ignora — el heartbeat/próximo evento mantiene viva la conexión
      }
    },
    [patchOrderRow, scheduleRefresh],
  );

  const connect = useCallback(() => {
    const controller = new AbortController();
    abortControllerRef.current = controller;
    // Un 401/403 nunca se resuelve solo reintentando cada RETRY_DELAY_MS — necesita un token
    // nuevo (re-login). Reintentar igual de rápido solo suma ruido a la red sin chance de éxito.
    let isAuthFailure = false;

    const run = async () => {
      try {
        const token = getCookie('token');
        const response = await fetch(buildSseUrl(), {
          headers: {
            Accept: 'text/event-stream',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          isAuthFailure = response.status === 401 || response.status === 403;
          throw new Error(`SSE connect failed: ${response.status}`);
        }

        setStatus('active');
        // Catch-up al (re)conectar: el sink del backend es un hot stream sin historial
        // (OrdenEventStreamServiceImpl — "los suscriptores tardíos solo ven eventos futuros").
        // Si la conexión estuvo caída aunque sea un instante (reconexión normal, un blip de red),
        // cualquier evento emitido en esa ventana se pierde para siempre y esta pestaña queda
        // desactualizada hasta un refresh manual — confirmado en vivo: una orden con 2 domain
        // events reales en Kafka (INSERTED + PLACED, ~5s de diferencia) se quedó mostrando la fila
        // optimista "En proceso" sin actualizarse sola. Sin este refetch de "ponerme al día", no
        // hay ningún otro camino para recuperar lo que se perdió mientras no había conexión activa.
        scheduleRefresh();

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

          let boundary = buffer.indexOf('\n\n');
          while (boundary !== -1) {
            const block = buffer.slice(0, boundary);
            buffer = buffer.slice(boundary + 2);

            let eventName = '';
            const dataLines: string[] = [];
            for (const line of block.split('\n')) {
              if (!line || line.startsWith(':')) continue;
              if (line.startsWith('event:')) {
                eventName = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                dataLines.push(line.slice(5).trim());
              }
            }
            if (dataLines.length > 0) {
              handleEventBlock(eventName, dataLines.join('\n'));
            }

            boundary = buffer.indexOf('\n\n');
          }
        }

        throw new Error('SSE stream ended by server');
      } catch {
        if (controller.signal.aborted) return;
        if (!mountedRef.current) return;
        setStatus('error');
        // Conexión pensada para estar siempre activa (ver CLAUDE.md — decoupled del toggle de
        // transmisión): reintenta indefinidamente en vez de rendirse tras N intentos. Excepción:
        // con sesión vencida, un reintento cada RETRY_DELAY_MS nunca va a funcionar hasta que el
        // usuario vuelva a loguearse — espaciar mucho más para no sumar ruido al 401.
        retryTimerRef.current = setTimeout(connect, isAuthFailure ? AUTH_RETRY_DELAY_MS : RETRY_DELAY_MS);
      }
    };

    void run();
  }, [handleEventBlock, scheduleRefresh]);

  const disconnect = useCallback(() => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setStatus('idle');
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    connect();
    return () => {
      mountedRef.current = false;
      disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { sseStatus: status };
};
