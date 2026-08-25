export interface ConfigurationSectionData {
  id: string;
  code: string;
  section: string;
  documentCount: number;
  status: boolean;
  description?: string;
  fondoId?: string | null;
  fondoNombre?: string | null;
}
