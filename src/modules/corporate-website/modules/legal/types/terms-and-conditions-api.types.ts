export interface BackendTermsAndConditions {
  id: number;
  title: string;
  subtitle: string;
  content: string;
}

/** Respuesta GET terms-and-conditions/active */
export interface ApiTermsAndConditionsResponse {
  status: "SUCCESS" | "FAILED" | boolean;
  message?: string;
  data: BackendTermsAndConditions;
}
