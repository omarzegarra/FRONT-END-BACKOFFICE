import httpClient from "@global/providers/HttpProvider/http.service";

const FILES_BASE_PATH = "files";

export interface UploadFileResponse {
  url: string;
  fileName: string;
}

export interface UploadFileParams {
  file: File;
  prefix: string;
}

export const uploadFile = async ({
  file,
  prefix,
}: UploadFileParams): Promise<UploadFileResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const queryParams = new URLSearchParams({
    prefix,
  });
  const endpoint = `${FILES_BASE_PATH}?${queryParams.toString()}`;

  const response = await httpClient<UploadFileResponse>(endpoint, {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": undefined,
      },
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
  const url =
    baseUrl && response.fileName
      ? `${baseUrl.replace(/\/$/, "")}/${FILES_BASE_PATH}/${response.fileName}`
      : response.url;

  return { ...response, url };
};

const VIDEO_BASE_PATH = "files/video";

export const uploadVideo = async ({
  file,
  prefix,
}: UploadFileParams): Promise<UploadFileResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const queryParams = new URLSearchParams({
    prefix,
  });
  const endpoint = `${VIDEO_BASE_PATH}?${queryParams.toString()}`;

  const response = await httpClient<UploadFileResponse>(endpoint, {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": undefined,
      },
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
  const url =
    baseUrl && response.fileName
      ? `${baseUrl.replace(/\/$/, "")}/${VIDEO_BASE_PATH}/${response.fileName}`
      : response.url;

  return { ...response, url };
};

export const deleteVideo = async ({
  fileUrlOrName,
}: DeleteFileParams): Promise<void> => {
  const fileName = getFileNameFromUrl(fileUrlOrName);
  if (!fileName) {
    throw new Error("Nombre de archivo no válido");
  }
  await httpClient(`${VIDEO_BASE_PATH}/${fileName}`, {
    method: "delete",
  });
};

export const getFileNameFromUrl = (urlOrName: string): string => {
  const trimmed = urlOrName?.trim() ?? "";
  if (!trimmed) return "";
  const segments = trimmed.split("/").filter(Boolean);
  return segments[segments.length - 1] ?? trimmed;
};

export const getFileUrl = (fileNameOrUrl: string): string => {
  const trimmed = (fileNameOrUrl ?? "").trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

  if (trimmed.startsWith("/files/") || trimmed.startsWith("files/")) {
    const cleanPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
    return baseUrl ? `${baseUrl}${cleanPath}` : trimmed;
  }

  return baseUrl ? `${baseUrl}/${FILES_BASE_PATH}/${trimmed}` : trimmed;
};

export interface DeleteFileParams {
  fileUrlOrName: string;
}

export const fetchFileAsObjectUrl = async (
  fileNameOrUrl: string
): Promise<string> => {
  const trimmed = (fileNameOrUrl ?? "").trim();
  if (!trimmed) return "";

  let endpoint: string;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const path = new URL(trimmed).pathname;
      endpoint = path.startsWith("/") ? path.slice(1) : path;
    } catch {
      return "";
    }
  } else if (trimmed.startsWith("/files/") || trimmed.startsWith("files/")) {
    endpoint = trimmed.startsWith("/") ? trimmed.slice(1) : trimmed;
  } else {
    endpoint = `${FILES_BASE_PATH}/${trimmed}`;
  }

  const blob = await httpClient<Blob>(endpoint, {
    method: "get",
    expectedType: "File",
  });

  return URL.createObjectURL(blob);
};

export const deleteFile = async ({
  fileUrlOrName,
}: DeleteFileParams): Promise<void> => {
  const fileName = getFileNameFromUrl(fileUrlOrName);
  if (!fileName) {
    throw new Error("Nombre de archivo no válido");
  }
  await httpClient(`${FILES_BASE_PATH}/${fileName}`, {
    method: "delete",
  });
};
