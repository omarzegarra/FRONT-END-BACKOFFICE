import { ResponsableFormat, ResponsableData } from "../interface/response/response-responsable.interface";
import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";

export const formatResponsables = (data: ResponsableData): ResponsableFormat[] => {
  return data.createdBy.map((r) => ({
    id: r,
    name: r,
  }));
};
