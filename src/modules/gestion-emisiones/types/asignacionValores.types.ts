// GET (/emisiones/preview-nemonico)
export interface PreviewNemonicoRequest {
  emisor: string;
  moneda: string;
  instrumento: string;
}

export interface PreviewNemonicoResponse {
  success: boolean;
  data: string;
  message: string;
}

// POST (valores/asignacion-masiva)
export interface AsignacionValorRequest {
  nemonico: string;
  codigoCliente: number;
  cantidad: number;
}

//-- Asignacion de valores por cada inversionista
export interface AsignacionValorResponseItem {
  nroRegistro: number;
  codigoCliente: number;
  estado: number;
  pais: string;
  moneda: string;
  emisor: string;
  cinv: string;
  valorNominal: number;
}

//-- Grupo completo de inversionistas asignados
export interface AsignacionValorResponse {
  success: boolean;
  data: AsignacionValorResponseItem[];
  message?: string;
}

// TIPOS FRONTEND DE ESTADO

//-- Inversionista con la cantidad ya asignada por el usuario en la tabla
export interface InvestorToAssign {
  id: string;
  name: string;
  quantity: number;
}

//-- Resultado de un POST individual, para reportar éxito/fallo por inversionista
export interface AssignmentResult {
  investorId: string;
  investorName: string;
  success: boolean;
  data?: AsignacionValorResponseItem;
  error?: string;
}

//-- Reseuumen de todos los intentos juntos
export interface RegisterAssignmentsOutput {
  nemonico: string;
  results: AssignmentResult[];
  allSucceeded: boolean;
}
