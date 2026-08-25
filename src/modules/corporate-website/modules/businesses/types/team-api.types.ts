export interface ApiTeamConfig {
  isVisible: boolean;
  title: string;
  description: string;
}

export interface ApiTeamDirectoryItem {
  id?: number;
  fullName: string;
  position: string;
  photoFile: string;
  pdfFile?: string;
  sortOrder: number;
  show?: boolean;
}

export interface ApiTeamExecutiveItem {
  id?: number;
  fullName: string;
  position: string;
  photoFile?: string;
  pdfFile?: string;
  sortOrder: number;
  show?: boolean;
}

export interface ApiTeamData {
  config: ApiTeamConfig;
  directory: {
    isVisible: boolean;
    items: ApiTeamDirectoryItem[];
  };
  executives: {
    isVisible: boolean;
    items: ApiTeamExecutiveItem[];
  };
}

export type ApiTeamDirectoryItemInput = Omit<ApiTeamDirectoryItem, "id">;
export type ApiTeamExecutiveItemInput = Omit<ApiTeamExecutiveItem, "id">;
export interface ApiTeamDataInput {
  config: ApiTeamConfig;
  directory: {
    isVisible: boolean;
    items: ApiTeamDirectoryItemInput[];
  };
  executives: {
    isVisible: boolean;
    items: ApiTeamExecutiveItemInput[];
  };
}

export interface ApiTeamResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiTeamData;
}

export interface ApiTeamRequestPayload {
  data: ApiTeamData;
}
