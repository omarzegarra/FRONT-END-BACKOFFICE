export interface BackendDataProtectionPolicy {
  id: number;
  title: string;
  content: string;
  version: number;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}

/** Respuesta GET data-protection-policies/active */
export interface ApiDataProtectionResponse {
  status: "SUCCESS" | "FAILED" | boolean;
  message?: string;
  data: BackendDataProtectionPolicy;
}
