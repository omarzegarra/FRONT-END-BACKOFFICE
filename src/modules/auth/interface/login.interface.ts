export interface UserResponse {
  codUsu: string;
  usuario: string;
  nombre: string;
  correo: string;
}

export interface GetProfile extends UserResponse {
  fechaInicio: number;
  fechaFin: number;
}
