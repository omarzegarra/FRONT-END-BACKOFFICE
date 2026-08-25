export interface EmpleadoDto {
  codUsu: number;
  nombreCompleto: string;
  auth: string;
}

export interface AprobadorDto {
  codUsu: number;
  nivel: number;
}

export interface AprobadoresResponse {
  empleados: EmpleadoDto[];
  aprobadores: AprobadorDto[];
}

export interface EmpleadoOption {
  value: number;
  label: string;
}

export interface ActualizarAprobadoresRequest {
  aprobador1: number;
  aprobador2: number;
}