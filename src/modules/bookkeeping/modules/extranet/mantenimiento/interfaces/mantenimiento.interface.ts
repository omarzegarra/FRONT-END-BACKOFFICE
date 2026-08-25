export interface FiltrosMantenimiento {
  tipoPagoId: number | null;
  categoriaId: number | null;
  tipoDocumentoId: string | null;
  numeroDocumento: string;
  nombre: string;
  estado: boolean | null;
}

export interface TipoPago {
  id: number;
  nombre: string;
}

export interface Categoria {
  id: number;
  nombre: string;
  tipoPagoId: number;
}

export interface TipoDocumento {
  id: string;
  nombre: string;
  longitudMin: number;
  longitudMax: number | null;
}

export interface MantenimientoItem {
  id: number;
  tipoPago: string;
  entidad: string;
  categoria?: string | null;
  estado: boolean;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}

export interface TipoDocumentoResponse {
  codigo: string;
  descripcion: string;
  longitudMin: number;
  longitudMax: number | null;
}