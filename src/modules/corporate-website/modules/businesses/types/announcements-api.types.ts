export type ApiPublishMode = "NOW" | "SCHEDULED";
export type ApiDisplayStatus = "ACTIVE" | "EXPIRED" | "PENDING";

export interface ApiComunicadoItem {
  comunicadoId: number;
  companyId: number;
  isEnabled: boolean;
  title: string;
  description: string;
  publishMode: ApiPublishMode;
  publishStartAt: number | null;
  publishEndAt: number | null;
  logoUrl: string | null;
  createdAt?: number;
  updatedAt?: number;
  displayStatus?: ApiDisplayStatus;
}

export interface ApiAnnouncementsData {
  items: ApiComunicadoItem[];
  generatedAt?: number;
}

export interface ApiAnnouncementsResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiAnnouncementsData;
}

export interface ApiComunicadoUpsertItem {
  companyId: number;
  isEnabled: boolean;
  title: string;
  description: string;
  publishMode: ApiPublishMode;
  publishStartAt: string | null;
  publishEndAt: string | null;
  logoUrl: string | null;
  comunicadoId?: number;
}

export interface ApiAnnouncementsUpsertPayload {
  items: ApiComunicadoUpsertItem[];
}
