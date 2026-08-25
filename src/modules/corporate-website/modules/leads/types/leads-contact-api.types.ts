export interface LeadsContactPageResponse {
  status?: "SUCCESS" | "FAILED";
  message?: string;
  data?: {
    items: BackendLeadContact[];
    total: number;
    page: number;
    size: number;
    totalPages: number;
  };
}

export interface BackendLeadContact {
  id: number;
  companyId?: number;
  empresa: string;
  companyName?: string;
  nombre: string;
  apellido?: string | null;
  email: string;
  celular?: string;
  telefono?: string;
  mensaje?: string | null;
  fecha: number;
}

export interface LeadsContactCreateRequest {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
}
