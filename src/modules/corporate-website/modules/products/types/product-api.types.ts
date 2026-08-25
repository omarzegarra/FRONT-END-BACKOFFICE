export type BackendDateArray = number[];

export interface BackendProductDatosGenerales {
  estado: boolean;
  nombreProducto: string;
  fondo: string;
  fondoId?: string | null;
  tipo: string;
  tipoId?: string | null;
  ruc: string;
  codigo: string;
  fechaCreacion: BackendDateArray | string;
  imagen: string | null;
  objetivo: string;
  introduccion?: string;
  estructura?: string;
  finalidad?: string;
  ventajas?: string;
}

export interface BackendProductPlazoDuracion {
  plazoDuracion: string;
  aPartirDel: BackendDateArray | string;
  fechaVigenciaHasta: BackendDateArray | string;
}

export interface BackendProductRentabilidad {
  descripcion: string;
}

export interface BackendProductCaracteristicasGenerales {
  tipoFondoMutuo: string;
  plazoSugeridoInversion: string;
  disponibilidadRescate: string;
  inversionMontoMinimo: string;
  tiempoMinimoPermanencia: string;
  asignacionValorCuota: string;
}

export interface BackendProductComisiones {
  suscripcion: string;
  comisionUnificada: string;
  vigenteDesde: BackendDateArray | string | null;
  rescate: string;
}

export interface BackendProductItem {
  id: number;
  datosGenerales: BackendProductDatosGenerales;
  plazoDuracion: BackendProductPlazoDuracion;
  rentabilidad: BackendProductRentabilidad;
  caracteristicasGenerales?: BackendProductCaracteristicasGenerales;
  comisiones?: BackendProductComisiones;
}

export interface ProductPageResponse {
  status: string;
  message: string;
  data: {
    content: BackendProductItem[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    hasNext?: boolean;
    hasPrevious?: boolean;
  };
}

export interface BulkUploadResponse {
  status: string;
  message: string;
  data: {
    empresaId: number;
    totalRegistros: number;
    registrados: number;
    errores: number;
    mensaje: string;
    archivoErroresNombre?: string;
    archivoErroresBase64?: string;
    detalleErrores?: Array<{
      fila: number;
      codigo: string | null;
      campo?: string | null;
      motivo: string;
    }>;
  };
}

export interface BulkErrorItem {
  fila: number;
  codigo?: string | null;
  campo?: string | null;
  motivo: string;
}

export interface ProductCreateUpdatePayload {
  empresaId: number;
  data: {
    datosGenerales: BackendProductDatosGenerales;
    plazoDuracion: BackendProductPlazoDuracion;
    rentabilidad: BackendProductRentabilidad;
    caracteristicasGenerales?: BackendProductCaracteristicasGenerales;
    comisiones?: BackendProductComisiones;
  };
}

export interface ProductCreateUpdateRequest extends ProductCreateUpdatePayload {}

export interface BackendProductConfigCreateDocumento {
  nombreDocumento: string;
  codigo: string;
  estado: boolean;
}

export interface BackendProductConfigCreateRequest {
  empresaId: number;
  data: {
    codigoSeccion: string;
    nombreSeccion: string;
    cantidadDocumento: number;
    descripcion?: string;
    estado: boolean;
    documentos: BackendProductConfigCreateDocumento[];
    idFondo?: string | null;
  };
}

export interface BackendProductConfigDocumento {
  id: number;
  nombreDocumento: string;
  codigo: string;
  estado: boolean;
}

export interface BackendProductConfigSeccion {
  id: number;
  codigoSeccion: string;
  nombreSeccion: string;
  cantidadDocumento: number;
  descripcion?: string;
  estado: boolean;
  documentos: BackendProductConfigDocumento[];
  idFondo?: string | null;
  nombreFondo?: string | null;
}

export interface ProductConfigPageResponse {
  status: string;
  message: string;
  data: {
    content: BackendProductConfigSeccion[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface BackendSegmentDocumentItem {
  id: number | null;
  idDocumentoConfiguracion: number;
  nombreSeccion: string;
  nombreDocumento: string;
  codigo: string;
  archivo: string | null;
  enlace: string | null;
  cargado: boolean;
  configuracionTipo?: string | null;
  codigoSeccion?: string | null;
  seccion?: string | null;
}

export interface SegmentDocumentResponse {
  status: string;
  message: string;
  data: {
    idEmpresa: number;
    documentos: BackendSegmentDocumentItem[];
  };
}

export interface SegmentDocumentCreateRequest {
  idEmpresa: number;
  codigo: string;
  archivo: string | null;
  enlace: string | null;
  productoId?: number | null;
}

export interface SegmentDocumentUpdateRequest {
  // idEmpresa?: number;
  // configuracionTipo?: string | null;
  // seccion?: string;
  // codigo: string;
  // nombreDocumento?: string;
  archivo: string | null;
  enlace: string | null;
}

export interface SegmentDocumentBulkUploadResponse {
  status: string;
  message: string;
  data: {
    totalRows: number;
    successCount: number;
    errorCount: number;
    inserted: BackendSegmentDocumentItem[];
    errors: Array<{
      rowNumber: number;
      codigo: string | null;
      message: string;
    }>;
  };
}
