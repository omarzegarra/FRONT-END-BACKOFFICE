export interface ApiTransparencyDocument {
  documentId: number;
  title: string;
  type: "file" | "link";
  filePath?: string | null;
  url?: string | null;
  sortOrder: number;
  isVisible?: boolean;
}

export interface ApiTransparencyCategory {
  categoryId: number;
  categoryName: string;
  sortOrder: number;
  isVisible?: boolean;
  documents: ApiTransparencyDocument[];
}

export interface ApiTransparencyData {
  categories: ApiTransparencyCategory[];
}

export interface ApiTransparencyResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiTransparencyData;
}

export interface ApiTransparencyPeriodicFile {
  id: number;
  title: string;
  periodo: string;
  filePath?: string | null;
}

export interface ApiTransparencyPeriodicFileListResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: { items: ApiTransparencyPeriodicFile[] };
}

export interface ApiTransparencyPeriodicFileResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiTransparencyPeriodicFile;
}
