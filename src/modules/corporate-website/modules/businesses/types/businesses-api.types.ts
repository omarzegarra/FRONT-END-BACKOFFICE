export interface SegempItem {
  idEmp: number;
  nomemp: string;
  abreviatura: string;
  logo: string;
  color: string;
  isPublicado: boolean;
  nOrden: number;
  flgTipo?: "I" | "E" | string;
}

/** Respuesta GET /segemp */
export interface ApiSegempResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: {
    items: SegempItem[];
    serverTime?: number;
  };
}
