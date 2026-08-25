export interface LeadsClaimCreateRequest {
  identificacionConsumidorReclamante: {
    nombre: string;
    apellido?: string | null;
    telefono: string;
    correo: string;
    dni?: string | null;
    companyId?: number | null;
    empresa?: string | null;
    provincia?: string | null;
    departamento?: string | null;
    direccion?: string | null;
    nombreTutor?: string | null;
    dniTutor?: string | null;
  };
  identificacionBienContratado?: {
    nombre?: string | null;
    detalle?: string | null;
  };
  detalleReclamacionPedidoConsumidor?: {
    nombre?: string | null;
    detalle?: string | null;
    pedido?: string | null;
  };
  notificacionResultadoReclamo?: {
    notificar?: boolean;
  };
  terminosCondiciones?: {
    proteccionDatosPersonales?: boolean;
    consentimientoTratamientoDatos?: boolean;
  };
}

export interface BackendLeadClaim {
  id?: string | number;
  identificacionConsumidorReclamante?: {
    nombre?: string | null;
    apellido?: string | null;
    telefono?: string | null;
    correo?: string | null;
    dni?: string | null;
    companyId?: number | null;
    empresa?: string | null;
    provincia?: string | null;
    departamento?: string | null;
    direccion?: string | null;
    nombreTutor?: string | null;
    dniTutor?: string | null;
  };
  identificacionBienContratado?: {
    nombre?: string | null;
    detalle?: string | null;
  };
  detalleReclamacionPedidoConsumidor?: {
    nombre?: string | null;
    detalle?: string | null;
    pedido?: string | null;
  };
  notificacionResultadoReclamo?: {
    notificar?: boolean;
  };
  terminosCondiciones?: {
    proteccionDatosPersonales?: boolean;
    consentimientoTratamientoDatos?: boolean;
  };
  nombre?: string;
  email?: string;
  telefono?: string;
  empresa?: string;
  companyId?: number;
  companyName?: string;
  tipo?: string;
  mensaje?: string;
  fecha?: number | string;
  fechaRegistro?: number | string;
  fechaEnvio?: number | string;
  hora?: string;
  horaRegistro?: string;
  documento?: string;
  provincia?: string;
  departamento?: string;
  direccion?: string;
  nombreTutor?: string;
  dniTutor?: string;
  proyecto?: boolean;
  servicio?: boolean;
  detalleBien?: string;
  reclamo?: boolean;
  queja?: boolean;
  detalleReclamacion?: string;
  pedidoConsumidor?: string;
  notificar?: boolean;
  aceptaPoliticas?: boolean;
  aceptaConsentimiento?: boolean;
}

export interface LeadsClaimPageResponse {
  status: string;
  message: string;
  data: {
    items: BackendLeadClaim[];
    total: number;
    page: number;
    size: number;
    totalPages: number;
  };
}
