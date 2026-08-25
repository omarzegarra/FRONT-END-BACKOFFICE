import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  BackendProductItem,
  ProductCreateUpdateRequest,
  ProductPageResponse,
  ProductConfigPageResponse,
  BackendProductConfigCreateRequest,
  SegmentDocumentResponse,
  SegmentDocumentCreateRequest,
  SegmentDocumentUpdateRequest,
  SegmentDocumentBulkUploadResponse,
  BulkUploadResponse,
} from "../types/product-api.types";

const PRODUCTS_BASE = "productos";

export const checkCodigoExists = async (
  empresaId: number,
  codigo: string,
  excludeId?: number,
): Promise<boolean> => {
  let url = `${PRODUCTS_BASE}/check-codigo?empresaId=${empresaId}&codigo=${encodeURIComponent(codigo)}`;
  if (excludeId != null) url += `&excludeId=${excludeId}`;
  const res = await httpClient<{ data: boolean }>(url, { method: "get" });
  return res.data;
};

interface GetProductsParams {
  page: number;
  size: number;
  nombreProducto?: string;
  empresaId?: number;
}

export const getProductsPage = async (
  params: GetProductsParams,
): Promise<ProductPageResponse> => {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));

  if (params.nombreProducto?.trim()) {
    searchParams.set("nombreProducto", params.nombreProducto.trim());
  }

  if (typeof params.empresaId === "number") {
    searchParams.set("empresaId", String(params.empresaId));
  }

  const query = searchParams.toString();
  return httpClient<ProductPageResponse>(`${PRODUCTS_BASE}?${query}`, {
    method: "get",
  });
};

export const getProductById = async (
  id: string | number,
  empresaId: number,
): Promise<BackendProductItem> => {
  const response = await httpClient<any>(
    `${PRODUCTS_BASE}/${id}?empresaId=${empresaId}`,
    { method: "get" },
  );
  return (response?.data?.data ??
    response?.data ??
    response) as BackendProductItem;
};

export const createProduct = async (
  body: ProductCreateUpdateRequest,
): Promise<unknown> => {
  return httpClient<unknown>(PRODUCTS_BASE, { method: "post", body });
};

export const updateProduct = async (
  id: string | number,
  body: ProductCreateUpdateRequest,
): Promise<unknown> => {
  return httpClient<unknown>(`${PRODUCTS_BASE}/${id}`, {
    method: "put",
    body,
  });
};

export const deleteProduct = async (
  id: string | number,
  empresaId: number,
): Promise<void> => {
  await httpClient<void>(`${PRODUCTS_BASE}/${id}?empresaId=${empresaId}`, {
    method: "delete",
  });
};

export const downloadProductTemplate = async (
  empresaId: number,
): Promise<{ data: Blob; filename: string }> => {
  const response = await httpClient<{ data: Blob; headers: Record<string, string> }>(
    `${PRODUCTS_BASE}/plantilla?empresaId=${empresaId}`,
    { method: "get", expectedType: "Blob" },
  );

  const disposition =
    response.headers?.["content-disposition"] ??
    response.headers?.["Content-Disposition"] ??
    "";
  const match = disposition.match(/filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i);
  const filename = decodeURIComponent(match?.[1] ?? match?.[2] ?? `plantilla-productos-${empresaId}.xlsx`);

  return { data: response.data, filename };
};

export const downloadDocumentTemplate = async (
  empresaId: number,
): Promise<{ data: Blob; filename: string }> => {
  const response = await httpClient<{ data: Blob; headers: Record<string, string> }>(
    `segemdocument/plantilla?empresaId=${empresaId}`,
    { method: "get", expectedType: "Blob" },
  );

  const disposition =
    response.headers?.["content-disposition"] ??
    response.headers?.["Content-Disposition"] ??
    "";
  const match = disposition.match(/filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i);
  const filename = decodeURIComponent(match?.[1] ?? match?.[2] ?? `plantilla-documentos-${empresaId}.xlsx`);

  return { data: response.data, filename };
};

export const bulkUploadProducts = async (
  empresaId: number,
  files: File[],
): Promise<BulkUploadResponse> => {
  const formData = new FormData();
  formData.append("empresaId", String(empresaId));

  files.forEach((file) => {
    formData.append("files", file);
  });

  return httpClient<any>(`${PRODUCTS_BASE}/bulk-excel`, {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": undefined,
      },
    },
  });
};

export const getProductConfigurations = async (
  empresaId: number,
  page: number = 0,
  size: number = 10,
): Promise<ProductConfigPageResponse> => {
  return httpClient<ProductConfigPageResponse>(
    `producto-configuracion?empresaId=${empresaId}&page=${page}&size=${size}`,
    {
      method: "get",
    },
  );
};

export const createProductConfiguration = async (
  body: BackendProductConfigCreateRequest,
): Promise<any> => {
  return httpClient<any>(`producto-configuracion`, {
    method: "post",
    body,
  });
};

export const updateProductConfiguration = async (
  id: string | number,
  body: BackendProductConfigCreateRequest,
): Promise<any> => {
  return httpClient<any>(`producto-configuracion/${id}`, {
    method: "put",
    body,
  });
};

export const getSegmentDocuments = async (
  empresaId: number,
  productoId?: number,
  idFondo?: string | null,
): Promise<SegmentDocumentResponse> => {
  const params = new URLSearchParams();
  if (productoId != null) params.set("productoId", String(productoId));
  if (idFondo) params.set("idFondo", idFondo);
  const query = params.toString() ? `?${params.toString()}` : "";
  return httpClient<SegmentDocumentResponse>(
    `segemdocument/empresa/${empresaId}${query}`,
    { method: "get" },
  );
};

export const createSegmentDocument = async (
  body: SegmentDocumentCreateRequest,
): Promise<unknown> => {
  return httpClient<unknown>("segemdocument", {
    method: "post",
    body,
  });
};

export const updateSegmentDocument = async (
  id: number,
  body: SegmentDocumentUpdateRequest,
): Promise<unknown> => {
  return httpClient<unknown>(`segemdocument/registro/${id}`, {
    method: "put",
    body,
  });
};

export const bulkUploadDocuments = async (
  empresaId: number,
  files: File[],
): Promise<SegmentDocumentBulkUploadResponse> => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("file", file);
  });

  return httpClient<SegmentDocumentBulkUploadResponse>(
    `segemdocument/carga-masiva/${empresaId}`,
    {
      method: "post",
      body: formData,
      config: {
        headers: {
          "Content-Type": undefined,
        },
      },
    },
  );
};

export const deleteProductConfiguration = async (
  id: string | number,
  empresaId: number,
): Promise<void> => {
  await httpClient<void>(
    `producto-configuracion/${id}?empresaId=${empresaId}`,
    { method: "delete" },
  );
};

export const toggleProductConfigurationStatus = async (
  id: string | number,
  empresaId: number,
): Promise<any> => {
  return httpClient<any>(
    `producto-configuracion/${id}/estado?empresaId=${empresaId}`,
    {
      method: "post",
    },
  );
};

export const toggleProductConfigurationDocumentStatus = async (
  id: string | number,
): Promise<any> => {
  return httpClient<any>(`producto-configuracion/documentos/${id}/estado`, {
    method: "post",
  });
};

export const deleteProductConfigurationDocument = async (
  id: string | number,
): Promise<void> => {
  await httpClient<void>(`producto-configuracion/documentos/${id}`, {
    method: "delete",
  });
};
