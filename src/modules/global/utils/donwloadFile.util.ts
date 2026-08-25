// Allowlist opcional de hosts de descarga (separados por coma), p. ej.
// NEXT_PUBLIC_ALLOWED_DOWNLOAD_HOSTS="s3.amazonaws.com,grupocoril.com"
const ALLOWED_DOWNLOAD_HOSTS = (process.env.NEXT_PUBLIC_ALLOWED_DOWNLOAD_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean);

// Solo se permite descargar desde URLs http(s); bloquea esquemas
// peligrosos como javascript:, data: o file: (mitigación SSRF/XSS).
// Si hay allowlist configurada, el host debe pertenecer a ella.
const resolveSafeDownloadUrl = (value: string): string | null => {
  try {
    const url = new URL(value, window.location.origin);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (
      ALLOWED_DOWNLOAD_HOSTS.length > 0 &&
      !ALLOWED_DOWNLOAD_HOSTS.some(
        (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
      )
    ) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
};

export const downloadFile = async (data: any, name?: string) => {
  try {
    let blobData: Blob;
    let fileName = name;

    // 🔹 Si viene respuesta completa de axios
    if (data?.data && data?.headers) {
      blobData = new Blob([data.data], {
        type: data.headers["content-type"],
      });

      if (!fileName) {
        const contentDisposition = data.headers["content-disposition"];
        if (contentDisposition) {
          const utf8Match = contentDisposition.match(/filename\*\=UTF-8''([^;]+)/);
          const normalMatch = contentDisposition.match(/filename="?([^"]+)"?/);

          if (utf8Match?.[1]) {
            fileName = decodeURIComponent(utf8Match[1]);
          } else if (normalMatch?.[1]) {
            fileName = normalMatch[1];
          }
        }
      }
    } else if (typeof data === "string") {
      const safeUrl = resolveSafeDownloadUrl(data);
      if (!safeUrl) {
        console.error("Blocked download from unsafe URL:", data);
        return;
      }
      // URL validada por resolveSafeDownloadUrl: solo http/https + allowlist de hosts.
      // Además este código corre en el navegador, no en el servidor (no hay SSRF real).
      const response = await fetch(safeUrl); // nosemgrep
      blobData = await response.blob();
    } else {
      blobData = data;
    }

    // 🔹 fallback si no vino nombre
    if (!fileName) {
      fileName = `download_${Date.now()}`;
    }

    const url = URL.createObjectURL(blobData);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error downloading file:", error);
  }
};