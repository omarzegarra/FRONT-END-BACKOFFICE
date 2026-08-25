import { toast } from "react-toastify";

const getErrorMessage = (error: unknown, fallback: string) => {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }

  return fallback;
};

export const reportGestionEmisionesError = (
  operation: string,
  error: unknown,
  fallback = "Ocurrió un problema al comunicarse con el servidor.",
) => {
  const message = getErrorMessage(error, fallback);
  console.error(`[Gestión de emisiones] ${operation}`, error);
  toast.error(message, { position: "top-right" });
  return message;
};

export const invalidBackendResponse = (operation: string, response?: any) =>
  new Error(
    response?.message ||
      `El servidor devolvió una respuesta inválida al ${operation}.`,
  );
