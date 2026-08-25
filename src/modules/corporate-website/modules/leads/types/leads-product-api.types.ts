export interface LeadsProductCreateRequest {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  producto: string;
}

export interface BackendLeadProduct {
  id?: string | number;
  nombre?: string;
  email?: string;
  telefono?: string;
  empresa?: string;
  companyId?: number;
  companyName?: string;
  fondoInversion?: string;
  producto?: string;
  productoInteres?: string;
  fecha?: number | string;
  fechaRegistro?: number | string;
  fechaEnvio?: number | string;
  hora?: string;
  horaRegistro?: string;
}
