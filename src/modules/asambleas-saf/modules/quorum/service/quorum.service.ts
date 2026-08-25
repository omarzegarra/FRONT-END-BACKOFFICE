import { BaseResponsePaginated } from "@global/global.interface";
import { IQuorumHistoryResp } from "../interface/quorum.interface";
import { QuorumReqSchema } from "../schema/quorum.schema";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getQuorumHistory = (req: QuorumReqSchema, page: number, size: number) : Promise<BaseResponsePaginated<IQuorumHistoryResp>> => {

    const queryParams = new URLSearchParams({
        page: String(page),
        size: String(size)
    });
    
    if (req.codFon) queryParams.append("codFon", req.codFon)
    if (req.fCierre) queryParams.append("fCierre", req.fCierre)

    return httpClient(`saf-asambleas/quorum?${queryParams}`, {
            method: "get"
    });
}