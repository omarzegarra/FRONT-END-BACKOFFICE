export type CampaignStatus = 'BORRADOR' | 'PENDIENTE' | 'ENVIANDO' | 'ENVIADO' | 'ERROR_PARCIAL' | 'CANCELADA';
export type CampaignClientStatus = 'PENDIENTE' | 'ENVIADO' | 'ERROR';

export interface CampaignResponse {
  id: number;
  nombre: string;
  descripcion: string;
  asunto: string;
  textoCuerpo: string;
  pdfNombre: string;
  pdfRuta: string;
  fechaEnvio: string;
  estado: CampaignStatus;
  totalClientes: number;
  enviados: number;
  errores: number;
  tipoContenido?: 'TEXTO' | 'PLANTILLA';
  templateNombre?: string;
  templateIdioma?: string;
  templateVariables?: string;
  creadoPor: string;
  creadoEn: string;
  actualizadoPor: string;
  actualizadoEn: string;
}

export interface CampaignClientResponse {
  id: number;
  campanaId: number;
  codigoCliente: string;
  nombreCliente: string;
  telefono: string;
  estado: CampaignClientStatus;
  fechaEnvio: string;
  mensajeError: string;
}

export interface CampaignCreateRequest {
  nombre: string;
  descripcion?: string;
  asunto: string;
  tipoContenido?: 'TEXTO' | 'PLANTILLA';
  textoCuerpo?: string;
  pdfNombre?: string;
  pdfRuta?: string;
  fechaEnvio?: string;
  templateNombre?: string;
  templateIdioma?: string;
  templateVariables?: string;
}

export interface CampaignUpdateRequest {
  nombre?: string;
  descripcion?: string;
  asunto?: string;
  tipoContenido?: 'TEXTO' | 'PLANTILLA';
  textoCuerpo?: string;
  pdfNombre?: string;
  pdfRuta?: string;
  fechaEnvio?: string;
  templateNombre?: string;
  templateIdioma?: string;
  templateVariables?: string;
}

export interface CampaignClientAddRequest {
  codigoCliente: string;
  nombreCliente?: string;
  telefono: string;
}

export interface CampaignSendResultResponse {
  campanaId: number;
  nombre: string;
  estado: CampaignStatus;
  totalClientes: number;
  mensaje: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T;
}

export type ClientOrigen = 'CHATBOT' | 'INSTAGRAM_CORIL' | 'INSTAGRAM_BOLSAPP' | 'TIKTOK' | 'OTROS';

export interface ClientResponse {
  id: number;
  codigoCliente: string;
  nombreCliente: string;
  telefono: string;
  dni?: string;
  recibirChatbot: boolean;
  origen?: ClientOrigen;
  correo?: string;
  funcionario?: number;
  contactado?: boolean;
  creadoPor: string;
  creadoEn: string;
  actualizadoPor: string;
  actualizadoEn: string;
}

export interface ClientCreateRequest {
  codigoCliente: string;
  nombreCliente?: string;
  telefono: string;
  dni?: string;
  recibirChatbot?: boolean;
  origen?: ClientOrigen;
  correo?: string;
  funcionario?: number;
  contactado?: boolean;
}

export interface ClientUpdateRequest {
  nombreCliente?: string;
  telefono?: string;
  dni?: string;
  recibirChatbot?: boolean;
  origen?: ClientOrigen;
  correo?: string;
  funcionario?: number;
  contactado?: boolean;
}

export interface PdfUploadResponse {
  nombre: string;
  url: string;
  tamanoBytes: number;
}

export interface EmpleadoCatalogoResponse {
  codigo: number;
  nombre: string;
}

export interface FuncionarioResponse {
  id: number;
  codigoFuncionario: number;
  numeroTelefono: string;
  correoFuncionario: string;
  estadoFuncionario: string;   // "0" = activo, "1" = inactivo
  estadoAsignacion: string;    // "1" = habilitado para chatbot, "0" = deshabilitado
  estac01: string;      // "1" = acepta campañas, "0" = no acepta
  creadoPor?: string;
  creadoEn?: string;
  actualizadoPor?: string;
  actualizadoEn?: string;
}

export interface FuncionarioCreateRequest {
  codigoFuncionario: number;
  numeroTelefono: string;
  correoFuncionario: string;
  estadoFuncionario?: string;
  estadoAsignacion?: string;
  estac01?: string;
}

export interface FuncionarioUpdateRequest {
  codigoFuncionario?: number;
  numeroTelefono?: string;
  correoFuncionario?: string;
  estadoFuncionario?: string;
  estadoAsignacion?: string;
  estac01?: string;
}
