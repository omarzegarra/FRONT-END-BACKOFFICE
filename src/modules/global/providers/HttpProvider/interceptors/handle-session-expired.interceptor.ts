import { useUnauthorizedStore } from "@global/store/unauthorized/useUnauthorizedStore";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

const SERVICE_UNAVAILABLE_TOAST_ID = "service-unavailable-generic";
const SERVICE_UNAVAILABLE_COOLDOWN_MS = 10000;
let lastServiceUnavailableToastAt = 0;

// Decodifica el payload de un JWT sin validar la firma -- solo para diagnóstico en consola.
const decodeJwtPayload = (token: string): Record<string, unknown> | null => {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = typeof window !== "undefined"
      ? decodeURIComponent(
          atob(normalized)
            .split("")
            .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
            .join("")
        )
      : Buffer.from(normalized, "base64").toString("utf-8");
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const logUnauthorizedDiagnostics = (error: AxiosError) => {
  const method = error.config?.method?.toUpperCase();
  const url = `${error.config?.baseURL ?? ""}${error.config?.url ?? ""}`;
  const headers = error.config?.headers as Record<string, unknown> | undefined;
  const authHeader =
    (headers?.Authorization as string | undefined) ??
    (typeof (headers as any)?.get === "function" ? (headers as any).get("Authorization") : undefined);

  console.group("%c[401] Unauthorized", "color:#DC2626;font-weight:bold;");
  console.log("Endpoint:", method, url);

  if (!authHeader) {
    console.warn("No se envió header Authorization en esta petición.");
    console.groupEnd();
    return;
  }

  const token = String(authHeader).replace(/^Bearer\s+/i, "");
  const payload = decodeJwtPayload(token);

  if (!payload || typeof payload.exp !== "number") {
    console.warn("Se envió Authorization pero no se pudo decodificar el exp del token.");
    console.groupEnd();
    return;
  }

  const expDate = new Date(payload.exp * 1000);
  const nowDate = new Date();
  const diffMin = Math.round((expDate.getTime() - nowDate.getTime()) / 60000);

  if (diffMin < 0) {
    console.warn(
      `El token expiró hace ${Math.abs(diffMin)} minuto(s) (exp: ${expDate.toLocaleString()}, ahora: ${nowDate.toLocaleString()}).`
    );
  } else {
    console.warn(
      `El token TODAVÍA es válido (expira en ${diffMin} minuto(s): ${expDate.toLocaleString()}) pero igual devolvió 401 -- probablemente sea un tema de permisos/scope en el backend, no de expiración.`
    );
  }

  console.groupEnd();
};

export const handleSessionExpired = async (error: AxiosError) => {
  if (typeof window !== "undefined") {
    const { status, data: responseData } = error.response || {};
    const messageFromServer = (responseData as { message?: string })?.message;

    if (status === 401) {
      logUnauthorizedDiagnostics(error);

      const isUnauthorized = useUnauthorizedStore.getState().isUnauthorized;

      if (!isUnauthorized) {
        // 🔹 Ahora se pasa el mensaje directamente al setUnauthorized
        useUnauthorizedStore
          .getState()
          .setUnauthorized(true, messageFromServer || "Session expired");
      }
    }

    if (status === 503) {
      const now = Date.now();
      const isToastActive = toast.isActive(SERVICE_UNAVAILABLE_TOAST_ID);
      const isInCooldown = now - lastServiceUnavailableToastAt < SERVICE_UNAVAILABLE_COOLDOWN_MS;

      if (!isToastActive && !isInCooldown) {
        toast.error("Hay servicios no disponibles. Contacte con el area de soporte.", {
          toastId: SERVICE_UNAVAILABLE_TOAST_ID,
        });
        lastServiceUnavailableToastAt = now;
      }
    }
  }

  return Promise.reject(error);
};
