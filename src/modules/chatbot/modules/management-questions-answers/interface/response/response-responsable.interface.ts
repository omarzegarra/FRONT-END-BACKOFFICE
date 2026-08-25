import { BaseResponse } from "@global/global.interface";

export interface ResponsableData {
  createdBy: string[]; // es un array de strings
}

export interface ResponsableFormat {
  id: string;   // podemos usar el mismo string como id
  name: string; // el valor que muestra en el select
}

export type MassiveResponsableResponse = BaseResponse<ResponsableData>;
