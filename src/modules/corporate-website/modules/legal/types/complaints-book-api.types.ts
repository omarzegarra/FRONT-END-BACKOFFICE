export interface BackendComplaintsBook {
  id: number;
  title: string;
  description: string;
  note: string;
  buttonText: string;
  buttonUrl: string;
  confirmationTitle: string;
  confirmationMessage: string;
  destinationEmail: string;
}

/** Respuesta GET complaints-book */
export interface ApiComplaintsBookResponse {
  status: "SUCCESS" | "FAILED" | boolean;
  message?: string;
  data: BackendComplaintsBook[];
}
