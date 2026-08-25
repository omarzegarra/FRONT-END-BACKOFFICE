export type TemplateStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAUSED';
export type TemplateCategory = 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';

export interface TemplateCreateRequest {
  nombre: string;
  idioma?: string;
  categoria: TemplateCategory;
  headerFormat?: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT';
  encabezado?: string;
  headerMediaUrl?: string;
  headerPublicUrl?: string;
  cuerpo: string;
  piePagina?: string;
  ejemplosCuerpo?: string[];
}

export type HeaderFormat = 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT';

export interface TemplateResponse {
  id: string;
  nombre: string;
  estado: TemplateStatus;
  categoria: string;
  idioma: string;
  headerFormat?: HeaderFormat;
  headerEjemploUrl?: string;
  encabezado?: string;
  cuerpo: string;
  piePagina?: string;
  motivoRechazo?: string;
}

export interface CampaignTemplateFieldResponse {
  campo: string;
  descripcion: string;
  ejemplo: string;
}

export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T;
}
