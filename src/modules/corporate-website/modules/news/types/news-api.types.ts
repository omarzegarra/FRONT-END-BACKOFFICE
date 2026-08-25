export type BackendDateArray = number[];

export interface BackendNewsItem {
  id: number;
  titulo: string;
  empresaId?: number;
  categoria: string;
  empresa: string;
  fechaPublicacion: BackendDateArray | string;
  publicado: boolean;
  contenidoArticulo: string;
  imagen: string | null;
  createdAt?: BackendDateArray | string;
  updatedAt?: BackendDateArray | string;
}

export interface NewsPageResponse {
  status: string;
  message: string;
  data: {
    content: BackendNewsItem[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    hasNext?: boolean;
    hasPrevious?: boolean;
  };
}

export interface NewsCreateUpdatePayload {
  titulo: string;
  categoria: string;
  empresa?: string;
  empresaId?: number | null;
  fechaPublicacion: string;
  publicado: boolean;
  contenidoArticulo: string;
  imagen: string | null;
}

export interface NewsCreateUpdateRequest {
  data: NewsCreateUpdatePayload;
}
